class LanguageManager {
    constructor() {
        this.currentLang = 'en';
        this.translations = {
            en: {
                loadingText: 'Generating your personalized routine...',
                restDay: 'Rest Day',
                activeRecovery: 'Active recovery',
                generalTips: 'General Tips',
                remember: 'Remember',
                tips: [
                    'Start with lighter weights and focus on form',
                    'Stay hydrated throughout your workout',
                    'Get adequate rest between workout days',
                    'Track your progress and adjust as needed',
                    'Listen to your body and rest when needed'
                ],
                injuryWarning: 'You mentioned having injuries or limitations',
                injuryAdvice: 'Please consult with a healthcare provider before starting any new exercise program. Listen to your body and stop if you experience pain.',
                sets: 'Sets',
                reps: 'Reps',
                days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
            },
            es: {
                loadingText: 'Generando tu rutina personalizada...',
                restDay: 'Día de Descanso',
                activeRecovery: 'Recuperación activa',
                generalTips: 'Consejos Generales',
                remember: 'Recuerda',
                tips: [
                    'Comienza con pesos ligeros y enfócate en la forma',
                    'Mantente hidratado durante tu entrenamiento',
                    'Descansa adecuadamente entre días de entrenamiento',
                    'Rastrea tu progreso y ajústalo según sea necesario',
                    'Escucha a tu cuerpo y descansa cuando sea necesario'
                ],
                injuryWarning: 'Mencionaste tener lesiones o limitaciones',
                injuryAdvice: 'Por favor consulta con un profesional de la salud antes de comenzar cualquier programa de ejercicio nuevo. Escucha a tu cuerpo y detente si experimentas dolor.',
                sets: 'Series',
                reps: 'Repeticiones',
                days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
            }
        };
        this.init();
    }

    init() {
        const langToggle = document.getElementById('lang-toggle');
        langToggle.addEventListener('click', () => this.toggleLanguage());
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'en' ? 'es' : 'en';
        this.updateLanguage();
        this.updateLangButton();
    }

    updateLanguage() {
        const elements = document.querySelectorAll('[data-en]');
        elements.forEach(element => {
            const enText = element.getAttribute('data-en');
            const esText = element.getAttribute('data-es');

            if (this.currentLang === 'es' && esText) {
                element.textContent = esText;
            } else if (this.currentLang === 'en' && enText) {
                element.textContent = enText;
            }
        });

        const placeholderElements = document.querySelectorAll('[data-en-placeholder]');
        placeholderElements.forEach(element => {
            const enPlaceholder = element.getAttribute('data-en-placeholder');
            const esPlaceholder = element.getAttribute('data-es-placeholder');

            if (this.currentLang === 'es' && esPlaceholder) {
                element.placeholder = esPlaceholder;
            } else if (this.currentLang === 'en' && enPlaceholder) {
                element.placeholder = enPlaceholder;
            }
        });

        document.documentElement.lang = this.currentLang;
    }

    updateLangButton() {
        const langText = document.querySelector('.lang-text');
        const flag = document.querySelector('.flag');

        if (this.currentLang === 'es') {
            langText.textContent = 'EN';
            flag.textContent = '🇺🇸';
        } else {
            langText.textContent = 'ES';
            flag.textContent = '🇪🇸';
        }
    }

    getText(key) {
        return this.translations[this.currentLang][key] || this.translations['en'][key];
    }
}

class FitnessRoutineGenerator {
    constructor() {
        this.form = document.getElementById('fitness-form');
        this.formSection = document.getElementById('form-section');
        this.routineSection = document.getElementById('routine-section');
        this.routineContent = document.getElementById('routine-content');
        this.backBtn = document.getElementById('back-btn');
        this.languageManager = new LanguageManager();

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        this.backBtn.addEventListener('click', () => this.showForm());
        this.setupConditionalFields();
    }

    setupConditionalFields() {
        const hasInjuriesCheckbox = document.getElementById('has-injuries');
        const injuriesDetails = document.getElementById('injuries-details');
        const injuriesTextarea = document.getElementById('injuries');

        hasInjuriesCheckbox.addEventListener('change', () => {
            if (hasInjuriesCheckbox.checked) {
                injuriesDetails.style.display = 'block';
                injuriesDetails.classList.add('show');
                injuriesTextarea.focus();
            } else {
                injuriesDetails.style.display = 'none';
                injuriesDetails.classList.remove('show');
                injuriesTextarea.value = '';
            }
        });
    }

    handleFormSubmit(e) {
        e.preventDefault();

        const formData = new FormData(this.form);
        const userData = this.parseFormData(formData);

        this.showLoading();

        setTimeout(() => {
            const routine = this.generateRoutine(userData);
            this.displayRoutine(routine, userData);
            this.showRoutine();
        }, 1500);
    }

    parseFormData(formData) {
        const equipment = [];
        for (let [key, value] of formData.entries()) {
            if (key === 'equipment') {
                equipment.push(value);
            }
        }

        return {
            age: parseInt(formData.get('age')),
            goals: formData.get('goals'),
            daysPerWeek: parseInt(formData.get('daysPerWeek')),
            timePerSession: parseInt(formData.get('timePerSession')),
            fitnessLevel: formData.get('fitnessLevel'),
            injuries: formData.get('injuries'),
            equipment: equipment
        };
    }

    generateRoutine(userData) {
        const routines = this.getRoutineTemplates();
        const baseRoutine = routines[userData.goals][userData.fitnessLevel];

        return this.customizeRoutine(baseRoutine, userData);
    }

    getRoutineTemplates() {
        return {
            'weight-loss': {
                'beginner': {
                    type: 'cardio-strength-mix',
                    focus: 'high-rep-low-weight',
                    exercises: {
                        cardio: ['Walking', 'Light Jogging', 'Stationary Bike', 'Swimming'],
                        strength: ['Bodyweight Squats', 'Modified Push-ups', 'Plank', 'Lunges', 'Wall Sits']
                    }
                },
                'intermediate': {
                    type: 'hiit-strength',
                    focus: 'moderate-intensity',
                    exercises: {
                        cardio: ['Running', 'Cycling', 'Jumping Jacks', 'Burpees', 'Mountain Climbers'],
                        strength: ['Push-ups', 'Squats', 'Deadlifts', 'Pull-ups', 'Dips']
                    }
                },
                'advanced': {
                    type: 'intense-hiit',
                    focus: 'high-intensity',
                    exercises: {
                        cardio: ['Sprint Intervals', 'Box Jumps', 'Battle Ropes', 'Plyometric Exercises'],
                        strength: ['Weighted Squats', 'Bench Press', 'Deadlifts', 'Pull-ups', 'Olympic Lifts']
                    }
                }
            },
            'muscle-gain': {
                'beginner': {
                    type: 'basic-strength',
                    focus: 'compound-movements',
                    exercises: {
                        strength: ['Squats', 'Push-ups', 'Rows', 'Overhead Press', 'Deadlifts'],
                        accessory: ['Bicep Curls', 'Tricep Extensions', 'Calf Raises', 'Planks']
                    }
                },
                'intermediate': {
                    type: 'split-training',
                    focus: 'progressive-overload',
                    exercises: {
                        strength: ['Barbell Squats', 'Bench Press', 'Bent-over Rows', 'Overhead Press', 'Deadlifts'],
                        accessory: ['Dumbbell Curls', 'Tricep Dips', 'Lateral Raises', 'Face Pulls']
                    }
                },
                'advanced': {
                    type: 'advanced-split',
                    focus: 'isolation-compound',
                    exercises: {
                        strength: ['Heavy Squats', 'Incline Bench', 'T-Bar Rows', 'Military Press', 'Romanian Deadlifts'],
                        accessory: ['Hammer Curls', 'Close-grip Bench', 'Cable Flies', 'Leg Curls']
                    }
                }
            },
            'endurance': {
                'beginner': {
                    type: 'cardio-base',
                    focus: 'aerobic-capacity',
                    exercises: {
                        cardio: ['Brisk Walking', 'Light Cycling', 'Swimming', 'Elliptical'],
                        strength: ['Bodyweight Squats', 'Push-ups', 'Planks', 'Lunges']
                    }
                },
                'intermediate': {
                    type: 'mixed-endurance',
                    focus: 'tempo-intervals',
                    exercises: {
                        cardio: ['Running', 'Cycling Intervals', 'Rowing', 'Circuit Training'],
                        strength: ['Squats', 'Push-ups', 'Pull-ups', 'Core Work']
                    }
                },
                'advanced': {
                    type: 'performance-endurance',
                    focus: 'vo2-max',
                    exercises: {
                        cardio: ['Long Runs', 'HIIT Intervals', 'Time Trials', 'Brick Workouts'],
                        strength: ['Functional Movements', 'Plyometrics', 'Core Stability']
                    }
                }
            },
            'strength': {
                'beginner': {
                    type: 'foundational-strength',
                    focus: 'movement-patterns',
                    exercises: {
                        strength: ['Goblet Squats', 'Push-ups', 'Bent-over Rows', 'Overhead Press', 'Hip Hinges'],
                        accessory: ['Planks', 'Glute Bridges', 'Band Pull-aparts']
                    }
                },
                'intermediate': {
                    type: 'strength-building',
                    focus: 'compound-lifts',
                    exercises: {
                        strength: ['Back Squats', 'Bench Press', 'Deadlifts', 'Overhead Press', 'Rows'],
                        accessory: ['Dips', 'Pull-ups', 'Bulgarian Split Squats', 'Farmer Walks']
                    }
                },
                'advanced': {
                    type: 'powerlifting-style',
                    focus: 'max-strength',
                    exercises: {
                        strength: ['Heavy Squats', 'Bench Press', 'Deadlifts', 'Overhead Press'],
                        accessory: ['Pause Bench', 'Front Squats', 'Romanian Deadlifts', 'Weighted Pull-ups']
                    }
                }
            },
            'general-fitness': {
                'beginner': {
                    type: 'balanced-fitness',
                    focus: 'overall-health',
                    exercises: {
                        cardio: ['Walking', 'Light Cycling', 'Swimming'],
                        strength: ['Bodyweight Squats', 'Push-ups', 'Planks', 'Lunges'],
                        flexibility: ['Basic Stretching', 'Yoga Poses']
                    }
                },
                'intermediate': {
                    type: 'well-rounded',
                    focus: 'functional-fitness',
                    exercises: {
                        cardio: ['Jogging', 'Cycling', 'Dancing', 'Sports'],
                        strength: ['Squats', 'Push-ups', 'Rows', 'Deadlifts'],
                        flexibility: ['Dynamic Stretching', 'Yoga Flow']
                    }
                },
                'advanced': {
                    type: 'athletic-performance',
                    focus: 'multi-modal',
                    exercises: {
                        cardio: ['Running', 'HIIT', 'Sports Training'],
                        strength: ['Complex Movements', 'Olympic Lifts', 'Functional Training'],
                        flexibility: ['Advanced Yoga', 'Mobility Work']
                    }
                }
            },
            'flexibility': {
                'beginner': {
                    type: 'basic-flexibility',
                    focus: 'mobility-foundation',
                    exercises: {
                        flexibility: ['Static Stretching', 'Basic Yoga', 'Foam Rolling'],
                        strength: ['Light Bodyweight', 'Stability Exercises']
                    }
                },
                'intermediate': {
                    type: 'dynamic-flexibility',
                    focus: 'range-of-motion',
                    exercises: {
                        flexibility: ['Dynamic Stretching', 'Yoga Flow', 'PNF Stretching'],
                        strength: ['Functional Movements', 'Stability Training']
                    }
                },
                'advanced': {
                    type: 'advanced-mobility',
                    focus: 'performance-flexibility',
                    exercises: {
                        flexibility: ['Advanced Yoga', 'Contortion Training', 'Targeted Mobility'],
                        strength: ['End-range Strengthening', 'Isometric Holds']
                    }
                }
            }
        };
    }

    customizeRoutine(baseRoutine, userData) {
        const weeklySchedule = this.createWeeklySchedule(userData.daysPerWeek);
        const dailyRoutines = [];

        weeklySchedule.forEach((day, index) => {
            if (day.type === 'workout') {
                const dayRoutine = this.createDayRoutine(baseRoutine, userData, index);
                dailyRoutines.push(dayRoutine);
            } else {
                dailyRoutines.push({
                    day: day.name,
                    type: 'rest',
                    activities: ['Light stretching', 'Walking', 'Meditation']
                });
            }
        });

        return dailyRoutines;
    }

    createWeeklySchedule(daysPerWeek) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        const schedule = [];

        if (daysPerWeek <= 3) {
            const workoutDays = [0, 2, 4]; // Mon, Wed, Fri
            days.forEach((day, index) => {
                schedule.push({
                    name: day,
                    type: workoutDays.slice(0, daysPerWeek).includes(index) ? 'workout' : 'rest'
                });
            });
        } else if (daysPerWeek <= 5) {
            const restDays = [1, 3]; // Tue, Thu for 5 days, add Sat for 4 days
            if (daysPerWeek === 4) restDays.push(5);
            days.forEach((day, index) => {
                schedule.push({
                    name: day,
                    type: restDays.includes(index) ? 'rest' : 'workout'
                });
            });
        } else {
            const restDay = daysPerWeek === 6 ? 6 : -1; // Sunday rest for 6 days
            days.forEach((day, index) => {
                schedule.push({
                    name: day,
                    type: index === restDay ? 'rest' : 'workout'
                });
            });
        }

        return schedule;
    }

    createDayRoutine(baseRoutine, userData, dayIndex) {
        const workoutTypes = this.getWorkoutTypes(baseRoutine.type, userData.daysPerWeek);
        const todayType = workoutTypes[dayIndex % workoutTypes.length];

        const exercises = this.selectExercises(baseRoutine, todayType, userData);
        const adjustedExercises = this.adjustForTime(exercises, userData.timePerSession);
        const finalExercises = this.adjustForInjuries(adjustedExercises, userData.injuries);

        const days = this.languageManager.getText('days');

        return {
            day: days[dayIndex],
            type: todayType,
            exercises: finalExercises
        };
    }

    getWorkoutTypes(routineType, daysPerWeek) {
        const workoutPlans = {
            'cardio-strength-mix': daysPerWeek <= 3 ? ['full-body', 'cardio', 'full-body'] : ['upper', 'cardio', 'lower', 'cardio', 'full-body'],
            'hiit-strength': daysPerWeek <= 3 ? ['hiit', 'strength', 'hiit'] : ['hiit', 'upper', 'hiit', 'lower', 'hiit'],
            'basic-strength': daysPerWeek <= 3 ? ['full-body', 'full-body', 'full-body'] : ['upper', 'lower', 'full-body', 'upper', 'lower'],
            'split-training': daysPerWeek <= 4 ? ['push', 'pull', 'legs', 'push'] : ['push', 'pull', 'legs', 'push', 'pull'],
            'balanced-fitness': daysPerWeek <= 3 ? ['full-body', 'cardio', 'full-body'] : ['strength', 'cardio', 'strength', 'flexibility', 'strength']
        };

        return workoutPlans[routineType] || ['full-body', 'cardio', 'full-body'];
    }

    selectExercises(baseRoutine, workoutType, userData) {
        const exercises = [];
        const availableExercises = baseRoutine.exercises;

        if (workoutType === 'cardio' || workoutType === 'hiit') {
            if (availableExercises.cardio) {
                availableExercises.cardio.slice(0, 4).forEach(exercise => {
                    exercises.push({
                        name: exercise,
                        sets: workoutType === 'hiit' ? 4 : 1,
                        reps: workoutType === 'hiit' ? '30 seconds on, 30 seconds rest' : '20-30 minutes',
                        notes: this.getExerciseNotes(exercise, userData)
                    });
                });
            }
        } else {
            if (availableExercises.strength) {
                availableExercises.strength.slice(0, 5).forEach(exercise => {
                    exercises.push({
                        name: exercise,
                        sets: this.getSets(userData.fitnessLevel),
                        reps: this.getReps(userData.goals, userData.fitnessLevel),
                        notes: this.getExerciseNotes(exercise, userData)
                    });
                });
            }

            if (availableExercises.accessory) {
                availableExercises.accessory.slice(0, 3).forEach(exercise => {
                    exercises.push({
                        name: exercise,
                        sets: Math.max(1, this.getSets(userData.fitnessLevel) - 1),
                        reps: this.getReps('accessory', userData.fitnessLevel),
                        notes: this.getExerciseNotes(exercise, userData)
                    });
                });
            }
        }

        return exercises;
    }

    getSets(fitnessLevel) {
        const setMap = { 'beginner': 2, 'intermediate': 3, 'advanced': 4 };
        return setMap[fitnessLevel] || 2;
    }

    getReps(goal, fitnessLevel) {
        const repMaps = {
            'weight-loss': { 'beginner': '12-15', 'intermediate': '15-20', 'advanced': '15-25' },
            'muscle-gain': { 'beginner': '8-12', 'intermediate': '8-12', 'advanced': '6-10' },
            'strength': { 'beginner': '5-8', 'intermediate': '3-6', 'advanced': '1-5' },
            'endurance': { 'beginner': '15-20', 'intermediate': '20-25', 'advanced': '25-30' },
            'accessory': { 'beginner': '10-15', 'intermediate': '12-15', 'advanced': '15-20' }
        };

        return repMaps[goal]?.[fitnessLevel] || '8-12';
    }

    getExerciseNotes(exercise, userData) {
        const notes = [];

        if (userData.fitnessLevel === 'beginner') {
            notes.push('Focus on proper form over speed');
        }

        if (userData.age > 50) {
            notes.push('Take extra time to warm up');
        }

        if (!userData.equipment.includes('gym-access') && !userData.equipment.includes('dumbbells')) {
            notes.push('Bodyweight variation');
        }

        return notes.join('. ');
    }

    adjustForTime(exercises, timePerSession) {
        if (timePerSession <= 30) {
            return exercises.slice(0, 4);
        } else if (timePerSession <= 45) {
            return exercises.slice(0, 6);
        }
        return exercises;
    }

    adjustForInjuries(exercises, injuries) {
        if (!injuries) return exercises;

        const injuryLower = injuries.toLowerCase();

        return exercises.map(exercise => {
            let modifiedExercise = { ...exercise };

            if (injuryLower.includes('knee') && exercise.name.toLowerCase().includes('squat')) {
                modifiedExercise.notes += '. Consider partial range of motion or wall sits instead';
            }

            if (injuryLower.includes('back') && exercise.name.toLowerCase().includes('deadlift')) {
                modifiedExercise.notes += '. Avoid heavy loading, focus on hip hinge pattern';
            }

            if (injuryLower.includes('shoulder') && exercise.name.toLowerCase().includes('press')) {
                modifiedExercise.notes += '. Limit overhead movements, use neutral grip';
            }

            return modifiedExercise;
        });
    }

    showLoading() {
        const loadingText = this.languageManager.getText('loadingText');
        this.routineContent.innerHTML = `<div class="loading">${loadingText}</div>`;
        this.showRoutine();
    }

    displayRoutine(routine, userData) {
        let html = '';

        if (userData.injuries) {
            const injuryWarning = this.languageManager.getText('injuryWarning');
            const injuryAdvice = this.languageManager.getText('injuryAdvice');
            html += `
                <div class="injury-note">
                    <strong>Important:</strong> ${injuryWarning}: "${userData.injuries}".
                    ${injuryAdvice}
                </div>
            `;
        }

        const restDay = this.languageManager.getText('restDay');
        const activeRecovery = this.languageManager.getText('activeRecovery');
        const sets = this.languageManager.getText('sets');
        const reps = this.languageManager.getText('reps');

        routine.forEach(day => {
            if (day.type === 'rest') {
                html += `
                    <div class="routine-day">
                        <h3>${day.day} - ${restDay}</h3>
                        <div class="rest-day">
                            <p>${activeRecovery}: ${day.activities.join(', ')}</p>
                        </div>
                    </div>
                `;
            } else {
                html += `
                    <div class="routine-day">
                        <h3>${day.day} - ${day.type.charAt(0).toUpperCase() + day.type.slice(1)} Day</h3>
                `;

                day.exercises.forEach(exercise => {
                    html += `
                        <div class="exercise">
                            <h4>${exercise.name}</h4>
                            <div class="exercise-details">
                                <strong>${sets}:</strong> ${exercise.sets} |
                                <strong>${reps}:</strong> ${exercise.reps}
                                ${exercise.notes ? `<br><em>${exercise.notes}</em>` : ''}
                            </div>
                        </div>
                    `;
                });

                html += '</div>';
            }
        });

        const generalTips = this.languageManager.getText('generalTips');
        const remember = this.languageManager.getText('remember');
        const tips = this.languageManager.getText('tips');

        html += `
            <div class="routine-day">
                <h3>${generalTips}</h3>
                <div class="exercise">
                    <h4>${remember}</h4>
                    <div class="exercise-details">
                        • ${tips.join('<br>• ')}
                    </div>
                </div>
            </div>
        `;

        this.routineContent.innerHTML = html;
    }

    showForm() {
        this.formSection.classList.add('active');
        this.routineSection.classList.remove('active');
    }

    showRoutine() {
        this.formSection.classList.remove('active');
        this.routineSection.classList.add('active');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new FitnessRoutineGenerator();
});