const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Bangalore, India",
    salary: "₹12-18 LPA",
    type: "Full Time",
    category: "Frontend",
    logo: "https://logo.clearbit.com/google.com",
    skills: ["React", "JavaScript", "CSS"],
    posted: "2 days ago"
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Amazon",
    location: "Hyderabad, India",
    salary: "₹15-22 LPA",
    type: "Full Time",
    category: "Backend",
    logo: "https://logo.clearbit.com/amazon.com",
    skills: ["Node.js", "Python", "AWS"],
    posted: "1 day ago"
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Flipkart",
    location: "Bangalore, India",
    salary: "₹8-14 LPA",
    type: "Full Time",
    category: "Design",
    logo: "https://logo.clearbit.com/flipkart.com",
    skills: ["Figma", "Adobe XD", "Sketch"],
    posted: "3 days ago"
  },
  {
    id: 4,
    title: "React Native Developer",
    company: "Swiggy",
    location: "Remote",
    salary: "₹10-16 LPA",
    type: "Remote",
    category: "Mobile",
    logo: "https://logo.clearbit.com/swiggy.com",
    skills: ["React Native", "JavaScript", "Redux"],
    posted: "5 days ago"
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "Razorpay",
    location: "Bangalore, India",
    salary: "₹14-20 LPA",
    type: "Full Time",
    category: "DevOps",
    logo: "https://logo.clearbit.com/razorpay.com",
    skills: ["Docker", "Kubernetes", "CI/CD"],
    posted: "1 week ago"
  },
  {
    id: 6,
    title: "Vue.js Developer",
    company: "Zomato",
    location: "Gurgaon, India",
    salary: "₹10-15 LPA",
    type: "Hybrid",
    category: "Frontend",
    logo: "https://logo.clearbit.com/zomato.com",
    skills: ["Vue.js", "JavaScript", "Tailwind"],
    posted: "4 days ago"
  },
  {
    id: 7,
    title: "Python Developer",
    company: "Infosys",
    location: "Chennai, India",
    salary: "₹6-10 LPA",
    type: "Full Time",
    category: "Backend",
    logo: "https://logo.clearbit.com/infosys.com",
    skills: ["Python", "Django", "PostgreSQL"],
    posted: "2 days ago"
  },
  {
    id: 8,
    title: "iOS Developer",
    company: "Paytm",
    location: "Noida, India",
    salary: "₹12-18 LPA",
    type: "Full Time",
    category: "Mobile",
    logo: "https://logo.clearbit.com/paytm.com",
    skills: ["Swift", "Xcode", "CoreData"],
    posted: "6 days ago"
  }
];

let currentCategory = "All";

function getBadgeColor(type) {
  if (type === "Full Time") return "bg-success";
  if (type === "Remote") return "bg-info";
  if (type === "Hybrid") return "bg-warning text-dark";
  return "bg-secondary";
}

function renderJobs(list) {
  const jobList = document.getElementById("jobList");
  const noJobs = document.getElementById("noJobs");
  const jobCount = document.getElementById("jobCount");

  if (list.length === 0) {
    jobList.innerHTML = "";
    noJobs.classList.remove("d-none");
    jobCount.textContent = "0 jobs found";
    return;
  }

  noJobs.classList.add("d-none");
  jobCount.textContent = `${list.length} jobs found`;

  jobList.innerHTML = list.map(job => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 border-0 shadow-sm job-card">
        <div class="card-body p-4">
          <div class="d-flex align-items-center mb-3">
            <img src="${job.logo}" alt="${job.company}"
              class="company-logo me-3"
              onerror="this.src='https://via.placeholder.com/50x50?text=${job.company[0]}'"
            />
            <div>
              <h6 class="mb-0 fw-bold">${job.company}</h6>
              <small class="text-muted">
                <i class="bi bi-geo-alt me-1"></i>${job.location}
              </small>
            </div>
            <span class="ms-auto badge ${getBadgeColor(job.type)} badge-type">
              ${job.type}
            </span>
          </div>
          <h5 class="card-title fw-bold mb-2">${job.title}</h5>
          <p class="text-success fw-semibold mb-3">
            <i class="bi bi-currency-rupee"></i>${job.salary}
          </p>
          <div class="d-flex flex-wrap gap-1 mb-3">
            ${job.skills.map(skill => `
              <span class="badge bg-light text-dark border">${skill}</span>
            `).join("")}
          </div>
          <div class="d-flex justify-content-between align-items-center mt-auto">
            <small class="text-muted">
              <i class="bi bi-clock me-1"></i>${job.posted}
            </small>
            <button class="btn btn-primary btn-sm px-3">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function filterJobs() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const filtered = jobs.filter(job => {
    const matchesCategory = currentCategory === "All" || job.category === currentCategory;
    const matchesSearch = job.title.toLowerCase().includes(search) ||
      job.company.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });
  renderJobs(filtered);
}

function filterByCategory(category) {
  currentCategory = category;

  // Update active button
  document.querySelectorAll("#filterButtons button").forEach(btn => {
    btn.classList.remove("btn-primary", "active-filter");
    btn.classList.add("btn-outline-primary");
  });

  event.target.classList.remove("btn-outline-primary");
  event.target.classList.add("btn-primary", "active-filter");

  filterJobs();
}

// Load all jobs on start
renderJobs(jobs);