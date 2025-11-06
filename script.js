const chatbox = document.getElementById("chatbox");
const userInput = document.getElementById("userInput");
const suggestedQueriesContainer = document.getElementById("suggested-queries");
const themeToggleBtn = document.getElementById("theme-toggle");

// --- All known topics for "Did you mean?" feature and data storage ---
const topics = [
    { keyword: "facilities", fullText: "School Facilities & Infrastructure" },
    { keyword: "infrastructure", fullText: "School Facilities & Infrastructure" },
    { keyword: "events", fullText: "Events and Clubs" },
    { keyword: "clubs", fullText: "Events and Clubs" },
    { keyword: "admission", fullText: "Admission Process & Eligibility" },
    { keyword: "eligibility", fullText: "Admission Process & Eligibility" },
    { keyword: "academic", fullText: "Academic Subjects & Board" },
    { keyword: "streams", fullText: "Academic Subjects & Board" },
    { keyword: "board", fullText: "Academic Subjects & Board" },
    { keyword: "fee", fullText: "Fee Structure" },
    { keyword: "cost", fullText: "Fee Structure" },
    { keyword: "contact", fullText: "Contact Us & Location" },
    { keyword: "location", fullText: "Contact Us & Location" },
    { keyword: "address", fullText: "Contact Us & Location" },
    { keyword: "about", fullText: "About Us & History" },
    { keyword: "history", fullText: "About Us & History" },
    { keyword: "mission", fullText: "About Us & History" },
    { keyword: "principal", fullText: "Principal's Message" },
    { keyword: "affiliation", fullText: "Affiliation" },
    { keyword: "green", fullText: "Green Campus Initiatives" },
    { keyword: "environment", fullText: "Green Campus Initiatives" },
    { keyword: "placements", fullText: "University Placements" },
    { keyword: "university", fullText: "University Placements" },
    { keyword: "ratio", fullText: "Student-Teacher Ratio" },
    { keyword: "alumni", fullText: "Alumni Network" },
    { keyword: "safety", fullText: "Safety & Security" },
    { keyword: "security", fullText: "Safety & Security" },
    { keyword: "timings", fullText: "School Timings" },
    { keyword: "hours", fullText: "School Timings" },
    { keyword: "transport", fullText: "Transport Facility" },
    // Greeting keywords
    { keyword: "hello", fullText: "Greetings" },
    { keyword: "hi", fullText: "Greetings" },
    { keyword: "hey", fullText: "Greetings" },
    { keyword: "who are you", fullText: "BotStatus" }
];

// Map fullText to a detailed response (ACCURATE DATA)
const accurateData = {
    "Greetings": `Hello! 👋 I'm the official **Mira Model School Assistant**, ready to help you with any queries about our campus, admissions, and more. How can I assist you today?`,

    "BotStatus": `I'm the Mira Model School Chat Assistant, an AI designed to provide you with quick and accurate information about the school. I'm functioning perfectly and ready to answer your questions!`,

    "About Us & History": `**Mira Model School** was established in **1972** by the **Oberoi Education Society**. We are a premier co-educational, Senior Secondary Day School located in Janakpuri, New Delhi. Our mission is to prepare students to be healthy, responsible, and informed adults who will play an active role in improving the world and protecting our cultural heritage. Our campus is spread over **4 Acres**.`,

    "Principal's Message": `The current Principal of Mira Model School is **Ms. Meenakshi Sant**. Her message often focuses on fostering an ecosystem of creativity, innovation, and research, and encouraging students to become lifelong learners, critical thinkers, and nation-builders.`,

    "Admission Process & Eligibility": `Admissions are open for various classes. For **Nursery**, the minimum age is generally **3+ years** as of March 31st of the academic year. The school uses a points system, giving weightage to neighborhood distance, sibling status, and alumni connections. For detailed dates and documents, please visit the official school website or contact the admission office.`,

    "Fee Structure": `The fee structure is subject to change and varies by class. As an example, the approximate **total yearly cost for a new Class 1 admission** is around **₹46,600** (as per a recent session). This includes Tuition, Admission, Development, and Other Annual fees. For the most accurate and up-to-date schedule, please contact the school office directly.`,

    "School Facilities & Infrastructure": `Our four-acre Green Campus boasts state-of-the-art infrastructure including:<br>• **Academics:** Smart Classes, Dedicated Science Labs, Maker's Labs, a Robotics Studio, and a Digital/Physical Library.<br>• **Sports:** Grounds for Cricket and Football, dedicated courts for Basketball, Tennis, and Badminton, plus **three Sport Climbing Walls**.<br>• **Arts:** A Centre for the Arts, Culture, Dance, Music, and Sculpture Labs.<br>• **General:** Indoor Auditorium, Open-Air Amphitheatre, Medical Facility (Clinic), and Cafeteria/Canteen.`,

    "Academic Subjects & Board": `We are affiliated with the **CBSE** and offer classes from Nursery to Class 12.<br>• **Primary (I-V):** Follows the Xseed learning programme.<br>• **Senior Secondary (XI-XII):** We offer all three streams: **Science** (Medical & Non-Medical), **Commerce**, and **Humanities**.`,

    "University Placements": `Our students have a strong track record of securing admissions at premier institutions in India and abroad. Our alumni have gone on to attend **Ashoka University, Delhi University (DU), JNU, IIT, NIFT**, and various universities in Australia, Canada, UK, and the USA.`,
    
    "Student-Teacher Ratio": `We focus on personalized learning and maintain a healthy **Student-Teacher Ratio of 24:1** to ensure every child receives individual attention.`,

    "Events and Clubs": `The school hosts a range of co-curricular activities. We have various clubs, including the **Interact Club** (affiliated with The Rotary Club), **ATL Lab/Club**, **Environment Club**, and **Heritage Club**. Activities include Debate, Drama, Music, Dance, and Picnics/Excursions.`,

    "Contact Us & Location": `You can reach the school here:<br>• **Address:** Shaheed Captain Anuj Nayyar Marg, B Block, Janakpuri, New Delhi - 110058<br>• **Landline:** 011-25500489, 011-25508486<br>• **Email:** office@miramodelschooldelhi.edu.in<br>• **Website:** <a href="http://www.miramodelschooldelhi.edu.in/" target="_blank">miramodelschooldelhi.edu.in</a>`,

    "Affiliation": `Mira Model School is affiliated with the **Central Board of Secondary Education (CBSE)**, New Delhi, for classes up to Senior Secondary (Class XII). Our Affiliation Number is **2730075**.`,

    "Green Campus Initiatives": `We are proud of our Progressive Green Campus, which spans **4 acres**. Key environmental initiatives include **Solar Power**, **100% Water Harvesting**, and **Wormi-composting/Recycling Facilities**.`,
    
    "Alumni Network": `Yes, having been established in 1972, Mira Model School has a large and globally established alumni network. The **"Mira Max"** network helps connect current students with alumni for mentorship and opportunities.`,
    
    "Safety & Security": `The school prioritizes student safety. The campus is monitored by **CCTV cameras**. We also have a **Student Tracking application** and an on-campus **Medical Facility (Clinic)** with a qualified nurse to handle any health concerns.`,
    
    "School Timings": `The typical school timings are:<br>• **Summer:** 7:30 AM to 1:30 PM<br>• **Winter:** 8:00 AM to 2:00 PM<br>These timings may vary slightly for different wings (Primary vs. Senior). Please contact the school office for the exact schedule for your child's class.`,
    
    "Transport Facility": `Yes, Mira Model School provides transportation facilities. For details on specific bus routes, timings, and fees, please contact the transport department at the school office.`
};

// --- Suggested Queries (UPDATED) ---
const suggestedQueries = [
    "What is the Fee Structure?",
    "Tell me about the Admission Process.",
    "What are the School Timings?",
    "What subjects are offered in Class 11?",
    "Do you have a Transport Facility?",
    "Tell me about University Placements.", // New Suggestion
    "What is the Student-Teacher Ratio?", // New Suggestion
    "Where can I find the Contact Details?" // New Suggestion
];

// Function to generate the suggested queries as clickable chips
function generateSuggestedQueries() {
    suggestedQueriesContainer.innerHTML = '';
    suggestedQueries.forEach(query => {
        const chip = document.createElement('div');
        chip.classList.add('suggestion-chip');
        chip.textContent = query;
        chip.onclick = () => askTopic(query);
        suggestedQueriesContainer.appendChild(chip);
    });
}

function normalizeQuery(query) {
  return query.toLowerCase().trim().replace(/[^a-z0-9\s]/g, "");
}

function findBestMatch(query) {
  const normalizedQuery = normalizeQuery(query);
  // Filter out short stop words for better keyword matching
  const words = normalizedQuery.split(/\s+/).filter(w => w.length > 2 && !['are', 'the', 'what', 'how', 'when', 'is', 'a', 'of', 'in'].includes(w));

  let bestMatch = null;
  let maxScore = 0;

  for (const topic of topics) {
    const topicKeywords = topic.keyword.split(/\s+/);
    let score = 0;

    // Check for exact fullText match (important for chip/button clicks)
    if (normalizeQuery(topic.fullText) === normalizedQuery) {
        return topic; 
    }

    // Check for keyword matches
    for (const word of words) {
      if (topicKeywords.includes(word)) {
        score++;
      }
    }
    
    // Additional score for full keyword phrase match
    if (normalizedQuery.includes(topic.keyword)) {
        score += 2;
    }

    if (score > maxScore) {
      maxScore = score;
      bestMatch = topic;
    }
  }

  // Only return a match if the score is reasonable
  return maxScore > 0 ? bestMatch : null;
}

function appendMessage(message, sender) {
  const container = document.createElement("div");
  container.classList.add("message-container", sender);

  const messageElement = document.createElement("div");
  messageElement.classList.add("message", sender);
  // Replace newlines with <br> for proper formatting
  messageElement.innerHTML = message.replace(/\n/g, '<br>');
  container.appendChild(messageElement);

  // Add Timestamp
  const timestampElement = document.createElement("span");
  timestampElement.classList.add("timestamp");
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  timestampElement.textContent = time;
  container.appendChild(timestampElement);

  // Add feedback buttons to bot messages
  if (sender === 'bot') {
    const feedbackDiv = document.createElement('div');
    feedbackDiv.classList.add('feedback-container');
    feedbackDiv.innerHTML = `
        <button class="feedback-btn like" onclick="recordFeedback(this, 'like')" title="Helpful"><i class="fas fa-thumbs-up"></i></button>
        <button class="feedback-btn dislike" onclick="recordFeedback(this, 'dislike')" title="Not Helpful"><i class="fas fa-thumbs-down"></i></button>
    `;
    // Timeout is needed so timestamp can calculate its position first
    setTimeout(() => {
        container.appendChild(feedbackDiv);
    }, 0);
  }

  chatbox.appendChild(container);
  // Scroll to the bottom
  chatbox.scrollTop = chatbox.scrollHeight;
}

function showTyping(callback) {
  const container = document.createElement("div");
  container.classList.add("message-container", "bot");
  container.id = "typing-indicator"; // Give it an ID to remove it later

  const typingMessage = document.createElement("div");
  typingMessage.classList.add("message", "bot");
  // HTML for the 3-dot animation
  typingMessage.innerHTML = `
    <div class="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  
  container.appendChild(typingMessage);
  chatbox.appendChild(container);
  chatbox.scrollTop = chatbox.scrollHeight;

  // Simulate a delay (for better UX)
  setTimeout(() => {
    const indicator = document.getElementById("typing-indicator");
    if (indicator) {
        indicator.remove();
    }
    callback();
  }, 900 + Math.random() * 500); // Realistic typing delay
}

function sendMessage() {
  const query = userInput.value.trim();
  if (query === "") return;

  // Append user message immediately
  appendMessage(query, "user");
  
  // Handle response after a slight delay
  handleUserQuery(query);
  
  // Clear input
  userInput.value = "";
  
  // Clear suggested queries after first user action
  suggestedQueriesContainer.innerHTML = '';
}

// Bind Enter key to sendMessage
userInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    sendMessage();
  }
});

function handleUserQuery(query) {
  let response = "";
  let topicFound = false;
  
  // Try to find a direct match first
  const match = findBestMatch(query);

  if (match && accurateData[match.fullText]) {
      response = accurateData[match.fullText];
      topicFound = true;
  }

  // Fallback: "Did you mean?" logic
  if (!topicFound) {
    const bestMatch = findBestMatch(query);
    if (bestMatch && bestMatch.fullText !== "Greetings" && bestMatch.fullText !== "BotStatus") { 
      // Create a clickable suggestion button *inside* the chat
      response = `I'm not sure I understand your query. Did you mean to ask about: <br><br><button class="suggestion-btn" onclick="askTopic('${bestMatch.fullText}')"><i class="fas fa-question-circle"></i> ${bestMatch.fullText}</button>`;
    } else {
      response =
        "I'm sorry, I couldn't find a clear answer for that. I am a specialized bot for Mira Model School. Please try rephrasing your question or selecting one of the topics from the Quick Access panel on the left.";
    }
  }

  showTyping(() => appendMessage(response, "bot"));
}

function askTopic(topic) {
  appendMessage(topic, "user"); 
  handleUserQuery(topic);
  // Clear suggested queries after chip/button click
  suggestedQueriesContainer.innerHTML = '';
}

function clearChat() {
  chatbox.innerHTML = '';
  // Re-send the initial greeting and regenerate chips
  showTyping(() => appendMessage(accurateData["Greetings"], "bot"));
  generateSuggestedQueries();
}

// --- SPEECH RECOGNITION ---
function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        // Use a temporary modal replacement for alert()
        const voiceError = document.createElement('div');
        voiceError.className = 'voice-error-modal';
        voiceError.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);padding:20px;background:white;border:1px solid red;z-index:100;border-radius:8px;box-shadow:0 0 10px rgba(0,0,0,0.5);';
        voiceError.innerHTML = 'Sorry, your browser doesn\'t support speech recognition. Please type your message.';
        document.body.appendChild(voiceError);
        setTimeout(() => voiceError.remove(), 3000);
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    userInput.placeholder = "Listening...";
    
    // Add visual feedback to the voice button
    const voiceBtn = document.querySelector('[title="Speak your message"]');
    voiceBtn.classList.add('listening-active');

    recognition.start();

    recognition.onresult = (event) => {
        const speech = event.results[0][0].transcript;
        userInput.value = speech;
        sendMessage();
    };

    recognition.onend = () => {
        userInput.placeholder = "Type your message here, e.g., 'What are the fees?'";
        voiceBtn.classList.remove('listening-active');
    };

    recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        userInput.placeholder = "Didn't catch that. Try again.";
        voiceBtn.classList.remove('listening-active');
    };
}


// --- THEME CHANGER FUNCTIONALITY ---
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    themeToggleBtn.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    themeToggleBtn.title = isDarkMode ? 'Toggle Light Mode' : 'Toggle Dark Mode';
}

// Check local storage for theme preference on load
(function applySavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
    const isDarkMode = document.body.classList.contains('dark-mode');
    themeToggleBtn.innerHTML = isDarkMode ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    themeToggleBtn.title = isDarkMode ? 'Toggle Light Mode' : 'Toggle Dark Mode';
})();

// --- FEEDBACK FUNCTIONALITY ---
function recordFeedback(button, type) {
    const container = button.closest('.feedback-container');
    
    // If already active, deactivate
    if (button.classList.contains('active')) {
        button.classList.remove('active');
        const confirmation = container.querySelector('.confirmation');
        if (confirmation) confirmation.remove();
        return;
    }
    
    // Deactivate all, then activate current button
    container.querySelectorAll('.feedback-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Remove old confirmation message
    container.querySelectorAll('.confirmation').forEach(c => c.remove());
    
    // Add new confirmation message
    const confirmation = document.createElement('span');
    confirmation.classList.add('confirmation');
    confirmation.style.marginLeft = '10px';
    confirmation.style.fontSize = '0.8rem';
    confirmation.style.opacity = '0.7';
    confirmation.textContent = type === 'like' ? 'Thanks for the feedback!' : 'Feedback recorded.';
    container.appendChild(confirmation);
}


// --- SLIDESHOW ---
(function () {
  const imgs = document.querySelectorAll("#slideshow img");
  if (imgs.length === 0) return;
  let i = 0;
  imgs[0].classList.add('active'); // Start with the first image active

  setInterval(() => {
    imgs[i].classList.remove("active");
    i = (i + 1) % imgs.length;
    imgs[i].classList.add("active");
  }, 5000); // Change image every 5 seconds
})();


// Initial greeting from the bot on page load
window.onload = function() {
    setTimeout(() => {
        showTyping(() => appendMessage(accurateData["Greetings"], "bot"));
        // Generate and display suggested chips on initial load
        generateSuggestedQueries(); 
    }, 500); // Short delay before welcome
}


