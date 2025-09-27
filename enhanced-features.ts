// TypeScript configuration for enhanced type safety
interface CursorPosition {
    x: number;
    y: number;
}

interface SkillItem {
    name: string;
    level: number;
    icon: string;
}

interface ProjectData {
    id: string;
    title: string;
    description: string;
    image: string;
    technologies: string[];
    liveUrl?: string;
    githubUrl?: string;
}

interface ContactFormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

// Enhanced Cursor Animation Class
class CustomCursor {
    private cursor: HTMLElement;
    private follower: HTMLElement;
    private mousePos: CursorPosition = { x: 0, y: 0 };
    private cursorPos: CursorPosition = { x: 0, y: 0 };
    private followerPos: CursorPosition = { x: 0, y: 0 };

    constructor() {
        this.cursor = document.querySelector('.cursor') as HTMLElement;
        this.follower = document.querySelector('.cursor-follower') as HTMLElement;
        this.init();
    }

    private init(): void {
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        this.animate();
        this.addHoverEffects();
    }

    private onMouseMove(e: MouseEvent): void {
        this.mousePos.x = e.clientX;
        this.mousePos.y = e.clientY;
    }

    private animate(): void {
        // Smooth cursor following with easing
        this.cursorPos.x += (this.mousePos.x - this.cursorPos.x) * 0.3;
        this.cursorPos.y += (this.mousePos.y - this.cursorPos.y) * 0.3;

        this.followerPos.x += (this.mousePos.x - this.followerPos.x) * 0.1;
        this.followerPos.y += (this.mousePos.y - this.followerPos.y) * 0.1;

        if (this.cursor) {
            this.cursor.style.transform = `translate(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px)`;
        }

        if (this.follower) {
            this.follower.style.transform = `translate(${this.followerPos.x - 20}px, ${this.followerPos.y - 20}px)`;
        }

        requestAnimationFrame(this.animate.bind(this));
    }

    private addHoverEffects(): void {
        const interactiveElements = document.querySelectorAll('a, button, .btn, .project-card, .skill-item');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.onHover());
            el.addEventListener('mouseleave', () => this.onLeave());
        });
    }

    private onHover(): void {
        if (this.cursor) this.cursor.style.transform += ' scale(1.5)';
        if (this.follower) this.follower.style.transform += ' scale(1.2)';
    }

    private onLeave(): void {
        if (this.cursor) {
            this.cursor.style.transform = this.cursor.style.transform.replace(' scale(1.5)', '');
        }
        if (this.follower) {
            this.follower.style.transform = this.follower.style.transform.replace(' scale(1.2)', '');
        }
    }
}

// Enhanced TypeWriter Class
class TypeWriter {
    private element: HTMLElement;
    private words: string[];
    private currentWord: string = '';
    private wordIndex: number = 0;
    private isDeleting: boolean = false;
    private typeSpeed: number = 100;
    private deleteSpeed: number = 50;
    private pauseTime: number = 2000;

    constructor(element: HTMLElement, words: string[], options: Partial<{
        typeSpeed: number;
        deleteSpeed: number;
        pauseTime: number;
    }> = {}) {
        this.element = element;
        this.words = words;
        
        // Apply options
        Object.assign(this, options);
        
        this.type();
    }

    private type(): void {
        const current = this.wordIndex % this.words.length;
        const fullWord = this.words[current];

        if (this.isDeleting) {
            this.currentWord = fullWord.substring(0, this.currentWord.length - 1);
        } else {
            this.currentWord = fullWord.substring(0, this.currentWord.length + 1);
        }

        this.element.innerHTML = `<span class="txt">${this.currentWord}</span>`;

        let speed = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

        if (!this.isDeleting && this.currentWord === fullWord) {
            speed = this.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.currentWord === '') {
            this.isDeleting = false;
            this.wordIndex++;
            speed = 500;
        }

        setTimeout(() => this.type(), speed);
    }
}

// Enhanced Skills Animation
class SkillsAnimator {
    private skills: SkillItem[] = [];
    private animationSpeed: number = 1500;

    constructor(skills: SkillItem[]) {
        this.skills = skills;
    }

    public animate(): void {
        const skillElements = document.querySelectorAll('.skill-level');
        
        skillElements.forEach((element, index) => {
            const skillLevel = element.getAttribute('data-level');
            if (skillLevel) {
                this.animateSkillBar(element as HTMLElement, parseInt(skillLevel), index * 100);
            }
        });
    }

    private animateSkillBar(element: HTMLElement, level: number, delay: number): void {
        element.style.setProperty('--skill-width', '0%');
        
        setTimeout(() => {
            element.style.transition = `--skill-width ${this.animationSpeed}ms ease-out`;
            element.style.setProperty('--skill-width', `${level}%`);
            element.classList.add('animate');
        }, delay);
    }
}

// Project Card 3D Effects
class ProjectCard3D {
    private cards: NodeListOf<HTMLElement>;

    constructor() {
        this.cards = document.querySelectorAll('.project-card');
        this.init();
    }

    private init(): void {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => this.onMouseMove(e, card));
            card.addEventListener('mouseleave', () => this.onMouseLeave(card));
        });
    }

    private onMouseMove(e: MouseEvent, card: HTMLElement): void {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 8;
        const rotateY = (centerX - x) / 8;
        
        card.style.transform = `
            perspective(1000px) 
            rotateX(${rotateX}deg) 
            rotateY(${rotateY}deg) 
            translateZ(20px)
        `;
        
        card.style.boxShadow = `
            ${rotateY * -1}px 
            ${rotateX}px 
            30px 
            rgba(0, 0, 0, 0.2)
        `;
    }

    private onMouseLeave(card: HTMLElement): void {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        card.style.boxShadow = '';
    }
}

// Enhanced Counter Animation
class CounterAnimator {
    private counters: NodeListOf<HTMLElement>;

    constructor() {
        this.counters = document.querySelectorAll('.stat-number');
    }

    public animateAll(): void {
        this.counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count') || '0');
            this.animateCounter(counter, target);
        });
    }

    private animateCounter(element: HTMLElement, target: number): void {
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            element.textContent = Math.floor(current).toString();
        }, 16);
    }
}

// Form Validator and Handler
class ContactFormHandler {
    private form: HTMLFormElement;
    private submitBtn: HTMLButtonElement;

    constructor() {
        this.form = document.querySelector('.contact-form') as HTMLFormElement;
        this.submitBtn = this.form?.querySelector('.btn') as HTMLButtonElement;
        this.init();
    }

    private init(): void {
        if (this.form) {
            this.form.addEventListener('submit', this.handleSubmit.bind(this));
            this.addValidation();
        }
    }

    private addValidation(): void {
        const inputs = this.form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input as HTMLInputElement));
            input.addEventListener('input', () => this.clearError(input as HTMLInputElement));
        });
    }

    private validateField(field: HTMLInputElement): boolean {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        switch (field.type) {
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(value);
                errorMessage = 'Please enter a valid email address';
                break;
            default:
                isValid = value.length > 0;
                errorMessage = 'This field is required';
        }

        this.showFieldError(field, isValid ? '' : errorMessage);
        return isValid;
    }

    private showFieldError(field: HTMLInputElement, message: string): void {
        let errorElement = field.parentElement?.querySelector('.error-message');
        
        if (message) {
            if (!errorElement) {
                errorElement = document.createElement('span');
                errorElement.className = 'error-message';
                field.parentElement?.appendChild(errorElement);
            }
            errorElement.textContent = message;
            field.classList.add('error');
        } else {
            this.clearError(field);
        }
    }

    private clearError(field: HTMLInputElement): void {
        const errorElement = field.parentElement?.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
        field.classList.remove('error');
    }

    private async handleSubmit(e: Event): Promise<void> {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data: ContactFormData = {
            name: formData.get('name') as string,
            email: formData.get('email') as string,
            subject: formData.get('subject') as string,
            message: formData.get('message') as string
        };

        // Validate all fields
        const inputs = this.form.querySelectorAll('input, textarea') as NodeListOf<HTMLInputElement>;
        let isFormValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) return;

        // Simulate form submission
        this.setSubmitState('sending');
        
        try {
            // Replace with actual API call
            await this.submitForm(data);
            this.setSubmitState('success');
            this.form.reset();
        } catch (error) {
            this.setSubmitState('error');
        }
    }

    private setSubmitState(state: 'sending' | 'success' | 'error'): void {
        const states = {
            sending: { text: 'Sending...', disabled: true },
            success: { text: 'Message Sent!', disabled: false },
            error: { text: 'Error! Try Again', disabled: false }
        };

        const currentState = states[state];
        this.submitBtn.textContent = currentState.text;
        this.submitBtn.disabled = currentState.disabled;

        if (state === 'success' || state === 'error') {
            setTimeout(() => {
                this.submitBtn.textContent = 'Send Message';
                this.submitBtn.disabled = false;
            }, 3000);
        }
    }

    private async submitForm(data: ContactFormData): Promise<void> {
        // Simulate API call
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                console.log('Form submitted:', data);
                resolve();
            }, 1500);
        });
    }
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', () => {
    // Initialize enhanced cursor
    new CustomCursor();

    // Initialize typewriter with skills
    const typewriterElement = document.querySelector('.typewriter') as HTMLElement;
    if (typewriterElement) {
        const words = typewriterElement.getAttribute('data-words')?.split(',') || [];
        new TypeWriter(typewriterElement, words, {
            typeSpeed: 80,
            deleteSpeed: 40,
            pauseTime: 1500
        });
    }

    // Initialize 3D project cards
    new ProjectCard3D();

    // Initialize contact form handler
    new ContactFormHandler();

    // Initialize skills animation on scroll
    const skillsSection = document.querySelector('.skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skills: SkillItem[] = [
                        { name: 'HTML5', level: 95, icon: 'fab fa-html5' },
                        { name: 'CSS3', level: 90, icon: 'fab fa-css3-alt' },
                        { name: 'JavaScript', level: 88, icon: 'fab fa-js' },
                        { name: 'React', level: 85, icon: 'fab fa-react' }
                    ];
                    
                    const skillsAnimator = new SkillsAnimator(skills);
                    skillsAnimator.animate();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(skillsSection);
    }

    // Initialize counter animation
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counterAnimator = new CounterAnimator();
                    counterAnimator.animateAll();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(aboutSection);
    }
});

// Export for potential use
export {
    CustomCursor,
    TypeWriter,
    SkillsAnimator,
    ProjectCard3D,
    CounterAnimator,
    ContactFormHandler
};