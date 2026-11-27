export const papers = [
    {
        id: 1,
        title: "Math 300 Final",
        description: "Exploration of particle systems.",
        subjects: ["Geometry", "Statistics", "Calculus"],
        date: "April 2023",
        file: "final_paper_math_300.pdf"
    },
    {
        id: 2,
        title: "Learning With Errors",
        description: "In this paper, I give an introduction to standard Learning with Errors (LWE), then ring based LWE.\n" +
	        "Then I provide a small visualization of standard LWE. Afterward, I briefly discuss some reasons why one\n" +
	        "might be used over the other and the hardness of the underlying LWE problem.",
        subjects: ["Geometry", "Public Key Encryption Scheme", "Group Theory", "Statistics", "Modular Arithmetic"],
        date: "April 2026",
        file: "LWE_paper.pdf"
    },
    {
        id: 3,
        title: "Gram-Schmidt Orthonormalization Process",
        description: "In this talk, I will begin by informally using graphical representations for the concept of a vector and\n" +
	        "then explain how to project a given vector onto a subspace. Afterward, I will provide another graphical rep-\n" +
	        "resentation as to how to create a set of orthogonal vectors using this method of projection, given an already\n" +
	        "existing set of linearly independent vectors for some inner product space. Then I will move to an algebraic\n" +
	        "standpoint in order to introduce rigour. Once the ideas are explained and after I have defined additional in-\n" +
	        "formation, the procedure known as the Gram-Schmidt Process will be given formally and proved. Afterwards,\n" +
	        "a general example will be demonstrated on how to computationally use the Gram-Schmidt method followed\n" +
	        "by the application of rotational matrices. While there will be mentions of geometric interpretations of con-\n" +
	        "cepts used and defined in this paper, the main focus is the algebra behind why the Gram-Schmidt process\n" +
	        "works, which in turn will give a deeper geometric understanding. This includes very detailed algebraic proofs\n" +
	        "and computations.",
        subjects: ["Geometry", "Linear Algebra", "Proof Writing", "Induction"],
        date: "Spring 2024",
        file: "Math_482_paper.pdf"
    }
];

export const subjects = [...new Set(papers.flatMap(paper => paper.subjects))].sort();