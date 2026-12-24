const items = [
    "Досвіду роботи поки немає.",
    "Навчальні проєкти: базові програми на Python, лабораторні з вебпрограмування."
];

function Experience() {
    return (
        <section className="mb-6 rounded-2xl bg-white p-6 shadow transition hover:shadow-lg dark:bg-slate-800">
            <h2 className="mb-4 rounded-2xl font-bold text-blue-700 dark:text-blue-400">Досвід</h2>
            <ul className="list-disc space-y-2 pl-6">
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </section>
    );
}

export default Experience