const textInput = document.getElementById("text-input");
const charCount = document.getElementById("char-count");
const speedSlider = document.getElementById("speed-slider");
const speedValue = document.getElementById("speed-value");

textInput.addEventListener("input", () => {
  const count = textInput.value.length;
  charCount.textContent = count;
});

// Update speed value display
speedSlider.addEventListener("input", () => {
  speedValue.textContent = `${speedSlider.value}x`;
});

// Main generation functionality
document.getElementById("generate-btn").addEventListener("click", async () => {
  const text = document.getElementById("text-input").value;
  const voice = document.getElementById("voice-select").value;
  const speed = parseFloat(document.getElementById("speed-slider").value);

  if (text.trim() === "") {
    showAlert("Please enter some text to convert.", "warning");
    return;
  }

  if (text.length > 5000) {
    showAlert(
      "Text is too long. Please keep it under 5000 characters.",
      "error"
    );
    return;
  }

  // Show loading state
  const button = document.getElementById("generate-btn");
  button.classList.add("loading");
  button.disabled = true;

  try {
    const response = await fetch("/generate-audio", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: text,
        voice: voice,
        speed: speed,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Something went wrong.");
    }

    const data = await response.json();
    const audioUrl = data.audio_url;

    displayAudioResult(audioUrl, data.filename || "audio.mp3");

    // Show success message
    showAlert("Voice recording generated successfully!", "success");
  } catch (error) {
    showAlert("Error: " + error.message, "error");
    console.error(error);
  } finally {
    // Reset button state
    button.classList.remove("loading");
    button.disabled = false;
  }
});

// Function to display audio result
function displayAudioResult(audioUrl, filename) {
  const audioOutput = document.getElementById("audio-output");
  audioOutput.innerHTML = `
    <h3><i class="fas fa-check-circle" style="color: #10b981;"></i> Your Voice Recording is Ready!</h3>
    <p style="margin-bottom: 1rem; color: #64748b;">High-quality audio generated from your content</p>
    <audio controls style="width: 100%; max-width: 500px; margin: 1rem 0;">
      <source src="${audioUrl}" type="audio/mpeg">
      Your browser does not support the audio element.
    </audio>
    <div style="margin-top: 1rem;">
      <a href="${audioUrl}" download="${filename}" class="download-btn">
        <i class="fas fa-download"></i>
        Download MP3
      </a>
    </div>

  `;
}

// Function to show alert messages
function showAlert(message, type = "info") {
  const existingAlert = document.querySelector(".alert");
  if (existingAlert) {
    existingAlert.remove();
  }

  const alert = document.createElement("div");
  alert.className = `alert alert-${type}`;

  const icons = {
    success: "fas fa-check-circle",
    error: "fas fa-exclamation-circle",
    warning: "fas fa-exclamation-triangle",
    info: "fas fa-info-circle",
  };

  alert.innerHTML = `
    <i class="${icons[type]}"></i>
    <span>${message}</span>
    <button class="alert-close" onclick="this.parentElement.remove()">
      <i class="fas fa-times"></i>
    </button>
  `;

  // Insert alert at the top of the converter section
  const converterSection = document.querySelector(".converter-section");
  converterSection.insertBefore(alert, converterSection.firstChild);

  setTimeout(() => {
    if (alert.parentElement) {
      alert.remove();
    }
  }, 5000);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add some sample text functionality
function addSampleText() {
  const sampleTexts = [
    "Welcome to our revolutionary new product launch! Today, we're excited to introduce a solution that will transform how you work, collaborate, and achieve your goals. Our cutting-edge technology combines artificial intelligence with user-friendly design to deliver an experience that's both powerful and intuitive.",

    "In today's fast-paced digital world, content creation has become more important than ever. Whether you're a blogger, marketer, or business owner, the ability to reach your audience through multiple channels is crucial for success. Audio content, in particular, has seen tremendous growth.",

    "Customer satisfaction is at the heart of everything we do. We believe that great products are built through understanding our users' needs and continuously improving based on their feedback. This commitment to excellence has helped us build a community of loyal customers.",
  ];

  const randomText =
    sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
  textInput.value = randomText;
  textInput.dispatchEvent(new Event("input"));
}
