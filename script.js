class QAItem {

    constructor(question, answer){
        this.question = question
        this.answer = answer
    }

    toggle(element){
        element.classList.toggle("active")

        const icon = element.querySelector(".icon")

        if(element.classList.contains("active")){
            icon.textContent = "-"
        }else{
            icon.textContent = "+"
        }
    }

    render(){
        const container = document.createElement("div")
        container.className = "faq-item"

        container.innerHTML = `
        <div class="question">
            ${this.question}
            <span class="icon">+</span>
        </div>
        <div class="answer">
            ${this.answer}
        </div>
        `

        container.addEventListener("click", () => {
            this.toggle(container)
        })

        return container
    }
}

const faqList = [
    new QAItem(
        "What is JavaScript?",
        "JavaScript is a programming language used to create interactive web pages."
    ),

    new QAItem(
        "What is OOP?",
        "Object Oriented Programming is a paradigm based on objects and classes."
    ),

    new QAItem(
        "Why use JavaScript in web development?",
        "It allows developers to build dynamic and interactive user interfaces."
    )
]

const faqContainer = document.getElementById("faq-container")

faqList.forEach(item => {
    faqContainer.appendChild(item.render())
})