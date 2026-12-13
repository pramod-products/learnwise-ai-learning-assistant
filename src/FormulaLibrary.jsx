
import { useState } from "react";
import { mathCategories } from "./mathCatalog";

// Each lesson contains its explanation, formulas, example,
// common mistake, detective challenge and practice question.
const makeLesson = (
  intro, formulas, example, mistakes,
  problem, clue, answer, explanation,
  question, options, correct, why
) => ({
  intro,
  formulas,
  example,
  mistakes,
  detective: { problem, clue, answer, explanation },
  questions: [{ q: question, options, answer: correct, why }],
});

const lessons = {
  // SETS
  "Introduction to Sets": makeLesson(
    "A set is a well-defined collection of distinct objects called elements.",
    [["Membership", "a ∈ A means a belongs to A"], ["Non-membership", "a ∉ A means a does not belong to A"], ["Number of elements", "n(A) = number of elements in A"]],
    "If A = {1, 2, 3, 4}, then 2 ∈ A and n(A) = 4.",
    "Do not repeat elements in a set.",
    "A = {2, 4, 6, 8}. Is 6 an element of A?",
    "Check whether 6 appears in the set.",
    "Yes. 6 ∈ A.",
    "The element 6 is present in the set.",
    "Which symbol means belongs to?",
    ["∉", "∈", "⊆", "∪"], "∈",
    "The symbol ∈ represents membership."
  ),
  "Types of Sets": makeLesson(
    "Sets are classified according to the number of elements and their relationships.",
    [["Empty set", "∅ or {}"], ["Singleton set", "A set with exactly one element"], ["Finite set", "A set with a limited number of elements"], ["Infinite set", "A set with unlimited elements"], ["Equal sets", "A = B when both contain exactly the same elements"]],
    "A = {1, 2, 3} is finite. B = {5} is a singleton set.",
    "The empty set has zero elements. {∅} has one element.",
    "Classify A = {10}.",
    "Count the elements.",
    "Singleton set.",
    "The set contains exactly one element.",
    "A set containing no elements is called:",
    ["Universal", "Singleton", "Empty", "Infinite"], "Empty",
    "An empty set contains no elements."
  ),
  Subsets: makeLesson(
    "A is a subset of B if every element of A is also an element of B.",
    [["Subset", "A ⊆ B"], ["Proper subset", "A ⊂ B"], ["Number of subsets", "2ⁿ"], ["Number of proper subsets", "2ⁿ − 1"]],
    "A = {1, 2}, B = {1, 2, 3}. Therefore A ⊆ B.",
    "Every set is a subset of itself. The empty set is a subset of every set.",
    "A = {2, 4}, B = {2, 4, 6}. Is A a subset of B?",
    "Check every element of A in B.",
    "Yes, A ⊆ B.",
    "Both 2 and 4 are present in B.",
    "How many subsets does a set with 3 elements have?",
    ["3", "6", "8", "9"], "8",
    "2³ = 8."
  ),
  "Power Set": makeLesson(
    "The power set of A is the set of all possible subsets of A.",
    [["Power set", "P(A) = set of all subsets of A"], ["Number of subsets", "n(P(A)) = 2ⁿ"]],
    "If A = {1, 2}, P(A) = {∅, {1}, {2}, {1, 2}}.",
    "Include both the empty set and the original set.",
    "How many elements are in the power set of {a, b, c}?",
    "There are three elements in the original set.",
    "8 elements.",
    "2³ = 8.",
    "The power set of a set with 4 elements contains:",
    ["4", "8", "12", "16"], "16",
    "2⁴ = 16."
  ),
  "Universal Set": makeLesson(
    "A universal set contains all elements being considered in a particular problem.",
    [["Universal set", "U"], ["Complement of A", "A′ = U − A"], ["Complement property", "A ∪ A′ = U"], ["Intersection property", "A ∩ A′ = ∅"]],
    "U = {1, 2, 3, 4, 5}, A = {1, 2}. Then A′ = {3, 4, 5}.",
    "The complement depends on the universal set.",
    "U = {1, 2, 3, 4, 5, 6}, A = {2, 4, 6}. Find A′.",
    "Select elements in U that are not in A.",
    "{1, 3, 5}",
    "These elements belong to U but not A.",
    "A ∩ A′ is always:",
    ["U", "A", "∅", "A′"], "∅",
    "A set and its complement have no common elements."
  ),
  "Venn Diagrams": makeLesson(
    "A Venn diagram represents sets using closed curves inside a rectangle representing the universal set.",
    [["Union", "A ∪ B"], ["Intersection", "A ∩ B"], ["Difference", "A − B"], ["Two-set counting", "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)"]],
    "If n(A)=20, n(B)=15 and n(A∩B)=5, then n(A∪B)=30.",
    "Subtract the intersection once because common elements were counted twice.",
    "20 students like cricket, 15 like football and 5 like both. How many like at least one?",
    "Use the union formula.",
    "30 students.",
    "20 + 15 − 5 = 30.",
    "Which operation represents elements common to both sets?",
    ["Union", "Intersection", "Difference", "Complement"], "Intersection",
    "Intersection contains common elements."
  ),
  "Operations on Sets": makeLesson(
    "Set operations combine sets, find common elements or identify elements belonging to only one set.",
    [["Union", "A ∪ B = elements in A or B or both"], ["Intersection", "A ∩ B = elements common to A and B"], ["Difference", "A − B = elements in A but not B"], ["Commutative law", "A ∪ B = B ∪ A"], ["Distributive law", "A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)"]],
    "A={1,2,3}, B={3,4,5}. A∪B={1,2,3,4,5}; A∩B={3}.",
    "Union includes all distinct elements. Intersection includes only common elements.",
    "A={1,2,3}, B={3,4}. Find A−B.",
    "Keep elements in A that are not in B.",
    "{1, 2}",
    "The element 3 is removed because it is also in B.",
    "If A={1,2} and B={2,3}, what is A∩B?",
    ["{1,2,3}", "{1}", "{2}", "{3}"], "{2}",
    "Only 2 is common to both sets."
  ),

  // RELATIONS AND FUNCTIONS
  "Cartesian Product": makeLesson(
    "The Cartesian product creates ordered pairs using elements from two sets.",
    [["Cartesian product", "A × B = {(a,b) : a∈A, b∈B}"], ["Number of ordered pairs", "n(A×B) = n(A) × n(B)"], ["Order property", "A×B is generally not equal to B×A"]],
    "A={1,2}, B={x,y}. A×B={(1,x),(1,y),(2,x),(2,y)}.",
    "The order matters. (1,x) and (x,1) are different ordered pairs.",
    "A has 2 elements and B has 3 elements. How many pairs are in A×B?",
    "Multiply the number of elements.",
    "6 ordered pairs.",
    "2 × 3 = 6.",
    "If n(A)=3 and n(B)=4, n(A×B) is:",
    ["7", "12", "9", "1"], "12",
    "3 × 4 = 12."
  ),
  Relations: makeLesson(
    "A relation from A to B is any subset of the Cartesian product A×B.",
    [["Relation", "R ⊆ A × B"], ["Domain", "Set of first elements of ordered pairs"], ["Range", "Set of second elements actually used"], ["Number of relations", "2^(mn), where n(A)=m and n(B)=n"]],
    "A={1,2}, B={3,4}. R={(1,3),(2,4)} is a relation from A to B.",
    "A relation does not need to connect every element of A or B.",
    "R={(1,2),(2,3),(3,3)}. What is its domain?",
    "Look at the first element of each pair.",
    "{1, 2, 3}",
    "The first elements are 1, 2 and 3.",
    "A relation from A to B is a subset of:",
    ["A∪B", "A×B", "A∩B", "B×B"], "A×B",
    "A relation is defined as a subset of the Cartesian product."
  ),
  Functions: makeLesson(
    "A function is a relation in which every input from the domain has exactly one output.",
    [["Function notation", "f : A → B"], ["Output", "y = f(x)"], ["Domain", "Allowed input values"], ["Codomain", "Declared set of possible outputs"], ["Range", "Actual output values"]],
    "If f(x)=2x+1, then f(2)=5.",
    "One input cannot have two different outputs. Different inputs can have the same output.",
    "A relation maps 1→3, 2→4 and 3→5. Is it a function?",
    "Check whether each input has exactly one output.",
    "Yes, it is a function.",
    "Each input has exactly one assigned output.",
    "In a function, each input must have:",
    ["No output", "Exactly one output", "Two outputs", "Unlimited outputs"], "Exactly one output",
    "This is the defining condition of a function."
  ),
  "Domain and Range": makeLesson(
    "The domain is the set of permitted input values. The range is the set of actual output values.",
    [["Domain", "All valid input values x"], ["Range", "All output values f(x)"], ["For f(x)=1/x", "x ≠ 0"], ["For f(x)=√x over real numbers", "x ≥ 0"]],
    "For f(x)=x² and domain {-2,-1,0,1,2}, range={0,1,4}.",
    "The range is not always the same as the codomain.",
    "For f(x)=x+2 with domain {1,2,3}, find the range.",
    "Substitute each domain value.",
    "{3, 4, 5}",
    "The outputs are 3, 4 and 5.",
    "For f(x)=1/x, which value is excluded from the real domain?",
    ["1", "−1", "0", "2"], "0",
    "Division by zero is undefined."
  ),

  // ALGEBRA
  "Complex Numbers": makeLesson(
    "A complex number has a real part and an imaginary part. It is written in the form a+ib.",
    [["Standard form", "z = a + ib"], ["Imaginary unit", "i² = −1"], ["Real part", "Re(z) = a"], ["Imaginary part", "Im(z) = b"]],
    "For z=3+4i, real part=3 and imaginary part=4.",
    "In z=a+ib, the imaginary part is b, not ib.",
    "For z=5−7i, identify its real and imaginary parts.",
    "Compare with a+ib.",
    "Real part=5; imaginary part=−7.",
    "The coefficient of i is −7.",
    "What is i²?",
    ["1", "−1", "i", "−i"], "−1",
    "The imaginary unit is defined by i²=−1."
  ),
  "Algebra of Complex Numbers": makeLesson(
    "Complex numbers can be added, subtracted, multiplied and divided using algebraic rules and i²=−1.",
    [["Addition", "(a+ib)+(c+id)=(a+c)+i(b+d)"], ["Subtraction", "(a+ib)−(c+id)=(a−c)+i(b−d)"], ["Multiplication", "(a+ib)(c+id)=(ac−bd)+i(ad+bc)"], ["Division", "Multiply numerator and denominator by the denominator's conjugate"]],
    "(2+3i)+(1+4i)=3+7i.",
    "During multiplication, replace i² with −1.",
    "Calculate (2+i)(3+i).",
    "Expand first, then replace i² with −1.",
    "5+5i.",
    "6+2i+3i+i² = 6+5i−1 = 5+5i.",
    "What is (1+i)+(2+3i)?",
    ["3+4i", "2+3i", "3+3i", "4+i"], "3+4i",
    "Add the real parts and imaginary coefficients separately."
  ),
  "Conjugate of a Complex Number": makeLesson(
    "The conjugate is obtained by changing the sign of the imaginary part.",
    [["Conjugate", "If z=a+ib, then z̄=a−ib"], ["Product", "z × z̄ = a²+b²"], ["Conjugate of conjugate", "(z̄)̄ = z"], ["Sum property", "z+z̄=2a"]],
    "If z=3+4i, then z̄=3−4i and z×z̄=25.",
    "Change only the sign of the imaginary part.",
    "Find the conjugate of 7−2i.",
    "Reverse the sign before the imaginary part.",
    "7+2i.",
    "The real part remains 7.",
    "The conjugate of 4+5i is:",
    ["−4+5i", "4−5i", "−4−5i", "5+4i"], "4−5i",
    "Only the imaginary part changes sign."
  ),
  "Modulus of a Complex Number": makeLesson(
    "The modulus represents the distance of a complex number from the origin in the complex plane.",
    [["Modulus", "|z|=√(a²+b²), if z=a+ib"], ["Squared modulus", "|z|²=z×z̄"], ["Non-negative property", "|z|≥0"]],
    "For z=3+4i, |z|=√(9+16)=5.",
    "The modulus is always non-negative.",
    "Find the modulus of 5+12i.",
    "Use the square root of the sum of squares.",
    "13.",
    "√(25+144)=√169=13.",
    "What is the modulus of 3+4i?",
    ["7", "1", "5", "25"], "5",
    "√(9+16)=5."
  ),
  "Quadratic Equations": makeLesson(
    "A quadratic equation is a polynomial equation of degree two.",
    [["Standard form", "ax²+bx+c=0, where a≠0"], ["Quadratic formula", "x=[−b±√(b²−4ac)]/(2a)"]],
    "x²−5x+6=0 becomes (x−2)(x−3)=0. Roots are 2 and 3.",
    "Identify a, b and c with their correct signs.",
    "Solve x²−5x+6=0.",
    "Find two numbers whose product is 6 and sum is 5.",
    "x=2 or x=3.",
    "(x−2)(x−3)=0.",
    "The degree of a quadratic equation is:",
    ["1", "2", "3", "4"], "2",
    "The highest power of the variable is 2."
  ),
  Discriminant: makeLesson(
    "The discriminant determines the nature of the roots of a quadratic equation.",
    [["Discriminant", "D=b²−4ac"], ["Two distinct real roots", "D>0"], ["Equal real roots", "D=0"], ["No real roots", "D<0"]],
    "For x²−5x+6=0, D=25−24=1. There are two distinct real roots.",
    "D<0 means no real roots, not no complex roots.",
    "For x²+2x+5=0, determine the nature of the real roots.",
    "Calculate D=b²−4ac.",
    "No real roots.",
    "D=4−20=−16.",
    "If the discriminant is zero, the roots are:",
    ["Distinct real", "Equal real", "Non-real", "Always zero"], "Equal real",
    "A zero discriminant gives two equal real roots."
  ),
  "Roots of Quadratic Equations": makeLesson(
    "The roots are values that satisfy a quadratic equation. Their sum and product can be found from its coefficients.",
    [["Sum of roots", "α+β=−b/a"], ["Product of roots", "αβ=c/a"], ["Equation from roots", "x²−(α+β)x+αβ=0"]],
    "For x²−5x+6=0, sum=5 and product=6.",
    "The sum is −b/a, not b/a.",
    "A quadratic equation has roots 2 and 5. Find their sum and product.",
    "Add and multiply the roots.",
    "Sum=7; product=10.",
    "2+5=7 and 2×5=10.",
    "For ax²+bx+c=0, the product of roots is:",
    ["b/a", "−b/a", "c/a", "−c/a"], "c/a",
    "The product of roots is c/a."
  ),
  "Linear Inequalities in One Variable": makeLesson(
    "A linear inequality compares two expressions using greater-than or less-than symbols.",
    [["Greater than", "x>a"], ["Less than", "x<a"], ["Greater than or equal to", "x≥a"], ["Less than or equal to", "x≤a"]],
    "x+3>5 gives x>2.",
    "An inequality gives a range of values, not necessarily one answer.",
    "Solve x+4<9.",
    "Subtract 4 from both sides.",
    "x<5.",
    "9−4=5.",
    "Which symbol means less than or equal to?",
    [">", "<", "≥", "≤"], "≤",
    "The symbol ≤ includes values smaller than or equal to the boundary."
  ),
  "Solving Inequalities": makeLesson(
    "Solving an inequality means finding all values that make it true.",
    [["Addition rule", "Adding the same number preserves the inequality"], ["Multiplication by positive", "The inequality sign stays the same"], ["Multiplication by negative", "The inequality sign reverses"], ["Division by negative", "The inequality sign reverses"]],
    "−2x>6. Divide by −2 and reverse the sign: x<−3.",
    "Remember to reverse the inequality sign when multiplying or dividing by a negative number.",
    "Solve −3x<12.",
    "Divide by −3 and reverse the sign.",
    "x>−4.",
    "Dividing by a negative number reverses < to >.",
    "When dividing an inequality by a negative number:",
    ["Sign stays same", "Sign reverses", "Both sides become zero", "No solution"], "Sign reverses",
    "Division by a negative number reverses the inequality."
  ),
  "Graphical Representation": makeLesson(
    "Inequality solutions can be represented on a number line using open or closed circles.",
    [["x>a", "Open circle at a; shade right"], ["x<a", "Open circle at a; shade left"], ["x≥a", "Closed circle at a; shade right"], ["x≤a", "Closed circle at a; shade left"]],
    "x≥3 includes 3 and every number greater than 3.",
    "Use a closed circle for ≥ or ≤ because the boundary is included.",
    "Represent x<4 on a number line.",
    "The boundary is not included and values are smaller than 4.",
    "Open circle at 4; shade left.",
    "The strict inequality excludes 4.",
    "Which circle is used for x≥5?",
    ["Open circle", "Closed circle", "No circle", "Two circles"], "Closed circle",
    "The value 5 is included."
  ),
  "Fundamental Principle of Counting": makeLesson(
    "The fundamental principle of counting calculates the number of possible outcomes when a task involves multiple choices.",
    [["Multiplication principle", "m choices followed by n choices gives m×n outcomes"], ["Addition principle", "Mutually exclusive alternatives give m+n outcomes"]],
    "3 shirts and 2 trousers give 3×2=6 outfits.",
    "Use multiplication for successive choices and addition for mutually exclusive alternatives.",
    "There are 4 shirts and 3 trousers. How many outfits are possible?",
    "One choice is followed by another.",
    "12 outfits.",
    "4×3=12.",
    "5 choices followed by 2 choices give:",
    ["7", "10", "3", "25"], "10",
    "5×2=10."
  ),
  "Factorial Notation": makeLesson(
    "Factorial notation represents the product of all positive integers up to a given number.",
    [["Factorial", "n!=n×(n−1)×...×2×1"], ["Zero factorial", "0!=1"], ["One factorial", "1!=1"]],
    "5!=5×4×3×2×1=120.",
    "Remember that 0!=1, not 0.",
    "Calculate 4!.",
    "Multiply all positive integers from 4 down to 1.",
    "24.",
    "4×3×2×1=24.",
    "What is 0!?",
    ["0", "1", "Undefined", "10"], "1",
    "Zero factorial is defined as 1."
  ),
  Permutations: makeLesson(
    "A permutation is an arrangement of objects in which order matters.",
    [["Number of permutations", "ⁿPᵣ=n!/(n−r)!"], ["Arranging all n objects", "n!"], ["Condition", "0≤r≤n"]],
    "Arranging 2 letters from A, B, C gives ³P₂=6.",
    "AB and BA are different arrangements in permutations.",
    "How many ways can 2 students be arranged from 4?",
    "Order matters, so use permutations.",
    "12 ways.",
    "⁴P₂=4!/2!=12.",
    "In permutations, does order matter?",
    ["Yes", "No", "Only sometimes", "Never"], "Yes",
    "Different orders are different arrangements."
  ),
  Combinations: makeLesson(
    "A combination is a selection of objects in which order does not matter.",
    [["Number of combinations", "ⁿCᵣ=n!/[r!(n−r)!]"], ["Symmetry property", "ⁿCᵣ=ⁿCₙ₋ᵣ"], ["Boundary property", "ⁿC₀=ⁿCₙ=1"]],
    "Selecting 2 students from 4 gives ⁴C₂=6.",
    "AB and BA are the same selection in combinations.",
    "How many ways can 2 students be selected from 5?",
    "Order does not matter.",
    "10 ways.",
    "⁵C₂=5!/(2!×3!)=10.",
    "In combinations, does order matter?",
    ["Yes", "No", "Always", "Only for 2 objects"], "No",
    "A combination is a selection, not an arrangement."
  ),
  "Introduction to Binomial Theorem": makeLesson(
    "The binomial theorem gives a systematic way to expand a positive integer power of a binomial expression.",
    [["Binomial theorem", "(x+y)ⁿ=Σ ⁿCᵣ xⁿ⁻ʳ yʳ"], ["Range of r", "r=0,1,2,...,n"], ["Number of terms", "n+1"]],
    "(x+y)²=x²+2xy+y².",
    "The powers of the first term decrease while the powers of the second term increase.",
    "Expand (x+2)².",
    "Use (a+b)²=a²+2ab+b².",
    "x²+4x+4.",
    "x²+2(x)(2)+2²=x²+4x+4.",
    "How many terms are in (x+y)⁴?",
    ["4", "5", "6", "8"], "5",
    "The number of terms is n+1."
  ),
  "General Term": makeLesson(
    "The general term gives any selected term in a binomial expansion without expanding every term.",
    [["General term", "Tᵣ₊₁=ⁿCᵣ aⁿ⁻ʳ bʳ"], ["Starting index", "r=0"], ["Term number", "r+1"]],
    "In (x+2)³, T₃=³C₂×x×2²=12x.",
    "For the third term, substitute r=2 because the term number is r+1.",
    "In (x+1)³, find the second term.",
    "For the second term, r=1.",
    "3x².",
    "T₂=³C₁×x²×1=3x².",
    "For the fourth term, what value of r is used?",
    ["1", "2", "3", "4"], "3",
    "The term number is r+1."
  ),
  "Middle Term": makeLesson(
    "The middle term or middle terms are the central terms in a binomial expansion.",
    [["If n is even", "One middle term: T₍ₙ/₂₎₊₁"], ["If n is odd", "Two middle terms: T₍ₙ₊₁₎/₂ and T₍ₙ₊₃₎/₂"], ["Total number of terms", "n+1"]],
    "For (x+y)⁴ there are 5 terms. The middle term is T₃.",
    "Check whether n is even or odd before deciding the number of middle terms.",
    "How many middle terms are there in (x+y)⁵?",
    "The exponent 5 is odd.",
    "Two middle terms.",
    "There are 6 terms, so the middle terms are the third and fourth.",
    "How many middle terms are there when n=6?",
    ["One", "Two", "Three", "Six"], "One",
    "An even exponent gives one middle term."
  ),
  Sequences: makeLesson(
    "A sequence is an ordered list of numbers arranged according to a rule. A series is the sum of the terms.",
    [["General term", "aₙ represents the nth term"], ["Finite sequence", "Contains a fixed number of terms"], ["Infinite sequence", "Continues without an ending term"], ["Series", "a₁+a₂+a₃+..."]],
    "2,4,6,8,10 is a sequence. Its series is 2+4+6+8+10.",
    "A sequence lists terms; a series adds the terms.",
    "Is 1+2+3+4 a sequence or a series?",
    "Look for the addition signs.",
    "A series.",
    "The terms are being added.",
    "A series is:",
    ["An ordered list only", "The sum of sequence terms", "A single number only", "A set"], "The sum of sequence terms",
    "A series represents the sum of sequence terms."
  ),
  "Arithmetic Progression": makeLesson(
    "An arithmetic progression is a sequence in which the difference between consecutive terms is constant.",
    [["Common difference", "d=a₂−a₁"], ["nth term", "aₙ=a+(n−1)d"], ["Sum of n terms", "Sₙ=n/2[2a+(n−1)d]"], ["Sum using last term", "Sₙ=n/2(a+l)"]],
    "For 2,4,6,8, a=2 and d=2. The fifth term is 10.",
    "Use n−1 in the nth-term formula.",
    "Find the 10th term of 3,7,11,15,...",
    "First find the common difference.",
    "39.",
    "a=3, d=4. a₁₀=3+9×4=39.",
    "What is the common difference of 5,8,11,14?",
    ["2", "3", "4", "5"], "3",
    "8−5=3."
  ),
  "Geometric Progression": makeLesson(
    "A geometric progression is a sequence in which the ratio between consecutive non-zero terms is constant.",
    [["Common ratio", "r=a₂/a₁"], ["nth term", "aₙ=arⁿ⁻¹"], ["Finite sum", "Sₙ=a(1−rⁿ)/(1−r), r≠1"], ["Infinite sum", "S∞=a/(1−r), only when |r|<1"]],
    "For 2,6,18,54, a=2 and r=3. The fourth term is 54.",
    "Use the infinite sum formula only when |r|<1.",
    "Find the fifth term of 3,6,12,24,...",
    "Identify the common ratio.",
    "48.",
    "a=3, r=2. a₅=3×2⁴=48.",
    "What is the common ratio of 2,6,18,54?",
    ["2", "3", "4", "6"], "3",
    "6÷2=3."
  ),
  "Arithmetic Mean": makeLesson(
    "The arithmetic mean of two numbers is their sum divided by 2.",
    [["AM of two numbers", "AM=(a+b)/2"], ["Common difference with k inserted AMs", "d=(b−a)/(k+1)"], ["Inserted AMs", "a+d, a+2d, ..., a+kd"]],
    "The arithmetic mean of 4 and 10 is 7.",
    "For k inserted means, divide the difference by k+1.",
    "Find the arithmetic mean of 8 and 14.",
    "Add the numbers and divide by 2.",
    "11.",
    "(8+14)/2=11.",
    "The arithmetic mean of 6 and 10 is:",
    ["6", "8", "10", "16"], "8",
    "(6+10)/2=8."
  ),
  "Geometric Mean": makeLesson(
    "The geometric mean of two positive numbers is the positive square root of their product.",
    [["GM of two positive numbers", "GM=√(ab)"], ["For k inserted GMs", "r=(b/a)^(1/(k+1)), for positive a and b"], ["Inserted GMs", "ar, ar², ..., arᵏ"]],
    "The geometric mean of 4 and 16 is √64=8.",
    "For the standard positive geometric mean, both numbers must be positive.",
    "Find the geometric mean of 9 and 25.",
    "Multiply the numbers, then take the square root.",
    "15.",
    "√(9×25)=√225=15.",
    "The geometric mean of 4 and 9 is:",
    ["5", "6", "6.5", "13"], "6",
    "√(4×9)=6."
  ),

  // TRIGONOMETRIC FUNCTIONS
  "Angles and Their Measures": makeLesson(
    "Angles measure the rotation of a ray around a fixed point. They can be measured in degrees or radians.",
    [["Degrees to radians", "θ × π/180"], ["Radians to degrees", "θ × 180/π"], ["Straight angle", "180° = π radians"], ["Complete angle", "360° = 2π radians"], ["Arc length", "s = rθ, when θ is in radians"]],
    "Convert 60° into radians: 60 × π/180 = π/3.",
    "Use radians in the arc length formula. Do not substitute degrees directly.",
    "Convert 90° into radians.",
    "Multiply 90 by π/180.",
    "π/2 radians.",
    "90 × π/180 = π/2.",
    "180° is equal to:",
    ["π/2", "π", "2π", "π/3"], "π",
    "A straight angle is π radians."
  ),
  "Trigonometric Ratios": makeLesson(
    "Trigonometric ratios relate the sides of a right-angled triangle to one of its acute angles.",
    [["Sine", "sin θ = Perpendicular / Hypotenuse"], ["Cosine", "cos θ = Base / Hypotenuse"], ["Tangent", "tan θ = Perpendicular / Base"], ["Cosecant", "cosec θ = 1/sin θ"], ["Secant", "sec θ = 1/cos θ"], ["Cotangent", "cot θ = 1/tan θ"], ["Tangent relation", "tan θ = sin θ / cos θ"]],
    "If perpendicular = 3 and hypotenuse = 5, then sin θ = 3/5.",
    "Identify the opposite side, adjacent side and hypotenuse relative to the chosen angle.",
    "The opposite side is 6 and hypotenuse is 10. Find sin θ.",
    "Sine is opposite side divided by hypotenuse.",
    "3/5.",
    "sin θ = 6/10 = 3/5.",
    "Which ratio is perpendicular divided by hypotenuse?",
    ["cos θ", "sin θ", "tan θ", "cot θ"], "sin θ",
    "sin θ = Perpendicular/Hypotenuse."
  ),
  "Signs of Trigonometric Functions": makeLesson(
    "The signs of trigonometric functions depend on the quadrant in which the angle lies.",
    [["First quadrant", "All ratios are positive"], ["Second quadrant", "sin θ and cosec θ are positive"], ["Third quadrant", "tan θ and cot θ are positive"], ["Fourth quadrant", "cos θ and sec θ are positive"], ["ASTC rule", "All, Sine, Tangent, Cosine"]],
    "150° lies in the second quadrant. Sine is positive and cosine is negative.",
    "Do not assume all trigonometric ratios are positive in every quadrant.",
    "In which quadrant are tangent positive and sine negative?",
    "Check the signs in all four quadrants.",
    "Third quadrant.",
    "Tangent is positive and sine is negative in the third quadrant.",
    "Which ratio is positive in the fourth quadrant?",
    ["Sine", "Cosine", "Tangent", "Cosecant"], "Cosine",
    "Cosine and secant are positive in the fourth quadrant."
  ),
  "Trigonometric Identities": makeLesson(
    "Trigonometric identities are equations involving trigonometric functions that hold wherever both sides are defined.",
    [["Pythagorean identity 1", "sin²θ + cos²θ = 1"], ["Pythagorean identity 2", "1 + tan²θ = sec²θ"], ["Pythagorean identity 3", "1 + cot²θ = cosec²θ"], ["Tangent identity", "tan θ = sin θ/cos θ"], ["Reciprocal identity", "sec θ = 1/cos θ"]],
    "If sin θ = 3/5 and θ is acute, cos θ = 4/5.",
    "Do not confuse sin²θ with sin(2θ). They are different expressions.",
    "If sin θ = 3/5 and θ is acute, find cos θ.",
    "Use sin²θ + cos²θ = 1.",
    "4/5.",
    "cos²θ = 1 − 9/25 = 16/25. Since θ is acute, cos θ = 4/5.",
    "Which identity is correct?",
    ["sin²θ − cos²θ = 1", "sin²θ + cos²θ = 1", "sin θ + cos θ = 1", "tan²θ + sec²θ = 1"],
    "sin²θ + cos²θ = 1",
    "This is the fundamental Pythagorean identity."
  ),
  "Graphs of Trigonometric Functions": makeLesson(
    "Trigonometric graphs show how sine, cosine and tangent values change as the angle changes.",
    [["Sine function", "y = sin x; period = 2π; range = [−1,1]"], ["Cosine function", "y = cos x; period = 2π; range = [−1,1]"], ["Tangent function", "y = tan x; period = π"], ["Sine zeros", "sin x = 0 when x = nπ"], ["Cosine zeros", "cos x = 0 when x = (2n+1)π/2"]],
    "The graph of y = sin x completes one full cycle from 0 to 2π.",
    "The period of tan x is π, while the periods of sin x and cos x are 2π.",
    "What is the period of y = cos x?",
    "One complete cosine cycle repeats after 2π.",
    "2π.",
    "cos(x + 2π) = cos x.",
    "What is the range of y = sin x?",
    ["All real numbers", "[0,1]", "[−1,1]", "[−π,π]"], "[−1,1]",
    "Sine values always lie between −1 and 1."
  ),

  // CALCULUS
  "Introduction to Limits": makeLesson(
    "A limit describes the value that a function approaches as its input approaches a particular number.",
    [["Limit notation", "lim(x→a) f(x) = L"], ["Constant limit", "lim(x→a) c = c"], ["Identity limit", "lim(x→a) x = a"], ["Sum rule", "lim(f+g) = lim f + lim g"], ["Product rule", "lim(fg) = (lim f)(lim g)"]],
    "lim(x→2)(x+3) = 2+3 = 5.",
    "A limit describes what a function approaches, not necessarily the value of the function at that point.",
    "Find lim(x→3)(2x+1).",
    "Direct substitution is possible.",
    "7.",
    "2(3)+1 = 7.",
    "Find lim(x→4)(x+2).",
    ["4", "5", "6", "8"], "6",
    "Substitute x=4 to get 4+2=6."
  ),
  "Limits of Functions": makeLesson(
    "Limits can be evaluated using algebraic rules, factorisation and standard trigonometric limits.",
    [["Standard trigonometric limit", "lim(x→0) sin x/x = 1"], ["Second standard limit", "lim(x→0) tan x/x = 1"], ["Cosine limit", "lim(x→0) (1−cos x)/x² = 1/2"], ["Polynomial limit", "lim(x→a) p(x) = p(a)"]],
    "lim(x→2)(x²−4)/(x−2) = lim(x→2)(x+2) = 4.",
    "In standard trigonometric limits, the angle must be measured in radians.",
    "Find lim(x→3)(x²−9)/(x−3).",
    "Factorise the numerator.",
    "6.",
    "(x²−9)/(x−3) = x+3 for x≠3. The limit is 6.",
    "What is lim(x→0) sin x/x?",
    ["0", "1", "−1", "Undefined"], "1",
    "This is a standard trigonometric limit, with x in radians."
  ),
  Derivatives: makeLesson(
    "A derivative measures the instantaneous rate of change of a function. It also represents the slope of the tangent to a curve.",
    [["Derivative definition", "f′(x) = lim(h→0)[f(x+h)−f(x)]/h"], ["Power rule", "d(xⁿ)/dx = nxⁿ⁻¹"], ["Constant rule", "d(c)/dx = 0"], ["Sum rule", "d(f+g)/dx = f′+g′"], ["Constant multiple rule", "d(cf)/dx = cf′"]],
    "If f(x)=x², then f′(x)=2x. At x=3, the derivative is 6.",
    "Multiply by the original power and reduce the exponent by one.",
    "Differentiate f(x)=x³.",
    "Use the power rule.",
    "f′(x)=3x².",
    "Bring down 3 and reduce the exponent from 3 to 2.",
    "The derivative of x⁴ is:",
    ["x³", "4x³", "4x", "x⁴"], "4x³",
    "Using the power rule, d(x⁴)/dx = 4x³."
  ),
  "Derivatives of Basic Functions": makeLesson(
    "Basic derivative formulas help differentiate common algebraic, trigonometric and exponential functions.",
    [["Constant", "d(c)/dx = 0"], ["Power function", "d(xⁿ)/dx = nxⁿ⁻¹"], ["Sine", "d(sin x)/dx = cos x"], ["Cosine", "d(cos x)/dx = −sin x"], ["Tangent", "d(tan x)/dx = sec² x"], ["Exponential", "d(eˣ)/dx = eˣ"]],
    "If y=3x²+5x+7, then dy/dx=6x+5.",
    "The derivative of a constant is zero. Remember the negative sign in the derivative of cos x.",
    "Differentiate y=sin x+cos x.",
    "Differentiate each term separately.",
    "dy/dx=cos x−sin x.",
    "The derivative of sin x is cos x, and the derivative of cos x is −sin x.",
    "The derivative of cos x is:",
    ["sin x", "−sin x", "cos x", "−cos x"], "−sin x",
    "The derivative of cos x is negative sine x."
  ),

  // PROBABILITY
  "Random Experiments": makeLesson(
    "A random experiment is an activity whose exact outcome cannot be predicted with certainty, even though its possible outcomes are known.",
    [["Sample space", "S = set of all possible outcomes"], ["Number of outcomes", "n(S) = number of outcomes"], ["Coin experiment", "S = {H,T}"], ["Die experiment", "S = {1,2,3,4,5,6}"]],
    "When a fair die is rolled once, the sample space is {1,2,3,4,5,6}.",
    "Do not confuse a sample space with an event. The sample space includes every possible outcome.",
    "A fair coin is tossed once. Write its sample space.",
    "A coin has two possible outcomes.",
    "{H,T}.",
    "The possible outcomes are Head and Tail.",
    "How many possible outcomes are there when a standard die is rolled once?",
    ["2", "4", "6", "8"], "6",
    "The outcomes are 1,2,3,4,5 and 6."
  ),
  Events: makeLesson(
    "An event is a subset of the sample space. It consists of one or more outcomes of a random experiment.",
    [["Event", "A ⊆ S"], ["Impossible event", "∅"], ["Sure event", "S"], ["Complementary event", "A′ = S−A"], ["Mutually exclusive events", "A∩B = ∅"]],
    "When a die is rolled, the event of getting an even number is A={2,4,6}.",
    "An event can contain one outcome or multiple outcomes.",
    "A die is rolled. Write the event of getting a number greater than 4.",
    "Select outcomes greater than 4.",
    "{5,6}.",
    "Only 5 and 6 are greater than 4.",
    "An impossible event is represented by:",
    ["S", "∅", "A", "A′"], "∅",
    "The empty set represents an event with no possible outcomes."
  ),
  "Probability of an Event": makeLesson(
    "Probability measures how likely an event is to occur. For equally likely outcomes, it is the ratio of favourable outcomes to total possible outcomes.",
    [["Classical probability", "P(A)=n(A)/n(S)"], ["Probability range", "0≤P(A)≤1"], ["Sure event", "P(S)=1"], ["Impossible event", "P(∅)=0"], ["Complement rule", "P(A′)=1−P(A)"]],
    "For a fair die, probability of getting an even number is 3/6=1/2.",
    "The classical formula assumes equally likely outcomes.",
    "A fair die is rolled. Find the probability of getting a number greater than 4.",
    "There are two favourable outcomes: 5 and 6.",
    "1/3.",
    "P(A)=2/6=1/3.",
    "What is the probability of getting a head when a fair coin is tossed once?",
    ["0", "1/4", "1/2", "1"], "1/2",
    "There is one favourable outcome out of two equally likely outcomes."
  ),

  // COORDINATE GEOMETRY
  "Slope of a Line": makeLesson(
    "The slope measures the steepness and direction of a straight line.",
    [["Slope through two points", "m=(y₂−y₁)/(x₂−x₁), when x₂≠x₁"], ["Slope-intercept form", "y=mx+c"], ["Horizontal line", "m=0"], ["Vertical line", "Slope is undefined"], ["Angle with positive x-axis", "m=tan θ"]],
    "For (1,2) and (3,6), m=(6−2)/(3−1)=2.",
    "Keep the coordinate order consistent. A vertical line has undefined slope.",
    "Find the slope through (2,3) and (4,7).",
    "Subtract the y-coordinates and divide by the x-coordinate difference.",
    "2.",
    "m=(7−3)/(4−2)=4/2=2.",
    "What is the slope of a horizontal line?",
    ["1", "0", "Undefined", "−1"], "0",
    "A horizontal line has no vertical change."
  ),
  "Angle Between Two Lines": makeLesson(
    "The angle between two straight lines can be calculated using their slopes.",
    [["Angle formula", "tan θ=|(m₂−m₁)/(1+m₁m₂)|"], ["Parallel lines", "m₁=m₂"], ["Perpendicular lines", "m₁m₂=−1"]],
    "If m₁=1 and m₂=0, then tan θ=1. The acute angle is 45°.",
    "For perpendicular non-vertical lines, the product of their slopes is −1.",
    "Two non-vertical lines have slopes 2 and −1/2. What is their relationship?",
    "Multiply their slopes.",
    "They are perpendicular.",
    "2×(−1/2)=−1.",
    "For two non-vertical perpendicular lines, m₁m₂ equals:",
    ["0", "1", "−1", "2"], "−1",
    "The product of their slopes is −1."
  ),
  "Forms of Equation of a Line": makeLesson(
    "A straight line can be represented using different equations depending on the information given.",
    [["Slope-intercept form", "y=mx+c"], ["Point-slope form", "y−y₁=m(x−x₁)"], ["Intercept form", "x/a+y/b=1"], ["General form", "Ax+By+C=0"]],
    "A line with slope 2 through (1,3) is y−3=2(x−1), or y=2x+1.",
    "Choose the form that matches the information given. In intercept form, a and b are the x- and y-intercepts.",
    "Find the equation of a line with slope 3 through (2,5).",
    "Use y−y₁=m(x−x₁).",
    "y−5=3(x−2), or y=3x−1.",
    "Substitute m=3, x₁=2 and y₁=5.",
    "Which is the slope-intercept form?",
    ["x²+y²=r²", "y=mx+c", "ax²+bx+c=0", "xy=c"], "y=mx+c",
    "m is the slope and c is the y-intercept."
  ),

  // CONIC SECTIONS
  Circle: makeLesson(
    "A circle is the set of all points in a plane at a fixed distance from a fixed point called the centre.",
    [["Centre-radius form", "(x−h)²+(y−k)²=r²"], ["Centre", "(h,k)"], ["Radius", "r"], ["Circle at origin", "x²+y²=r²"], ["General form", "x²+y²+2gx+2fy+c=0"], ["Centre of general form", "(−g,−f)"], ["Radius of general form", "√(g²+f²−c)"]],
    "For x²+y²=25, centre=(0,0) and radius=5.",
    "The radius is the square root of the constant in x²+y²=r².",
    "Find the radius of x²+y²=49.",
    "Compare with x²+y²=r².",
    "7.",
    "r²=49, so r=7.",
    "What is the radius of x²+y²=36?",
    ["3", "6", "18", "36"], "6",
    "r²=36, so r=6."
  ),
  Parabola: makeLesson(
    "A parabola is a conic section formed by points equally distant from a fixed point called the focus and a fixed line called the directrix.",
    [["Opens right", "y²=4ax"], ["Opens left", "y²=−4ax"], ["Opens upward", "x²=4ay"], ["Opens downward", "x²=−4ay"], ["For y²=4ax, focus", "(a,0)"], ["For y²=4ax, directrix", "x=−a"]],
    "For y²=12x, 4a=12, so a=3. The focus is (3,0).",
    "Identify which variable is squared. This determines the direction of the parabola.",
    "Find the focus of y²=20x.",
    "Compare 20 with 4a.",
    "(5,0).",
    "4a=20 gives a=5, so the focus is (a,0).",
    "The standard equation of a parabola opening upward is:",
    ["y²=4ax", "x²=4ay", "x²+y²=a²", "x²/a²+y²/b²=1"], "x²=4ay",
    "This represents an upward-opening parabola when a is positive."
  ),
  Ellipse: makeLesson(
    "An ellipse is a conic section in which the sum of distances from any point on it to two fixed foci is constant.",
    [["Major axis along x-axis", "x²/a²+y²/b²=1, a>b"], ["Major axis along y-axis", "x²/b²+y²/a²=1, a>b"], ["Focal relation", "c²=a²−b²"], ["Eccentricity", "e=c/a"], ["Horizontal major axis foci", "(±c,0)"], ["Vertical major axis foci", "(0,±c)"]],
    "For x²/25+y²/9=1, a=5, b=3 and c=4.",
    "The larger denominator identifies the direction of the major axis. Remember c²=a²−b².",
    "For x²/25+y²/9=1, find c.",
    "Use c²=a²−b².",
    "4.",
    "c²=25−9=16, so c=4.",
    "For an ellipse, the relation is:",
    ["c²=a²+b²", "c²=a²−b²", "a²=b²−c²", "c=a+b"], "c²=a²−b²",
    "This is the focal relation for an ellipse."
  ),
  Hyperbola: makeLesson(
    "A hyperbola is a conic section in which the absolute difference of distances from any point on it to two fixed foci is constant.",
    [["Transverse axis along x-axis", "x²/a²−y²/b²=1"], ["Transverse axis along y-axis", "y²/a²−x²/b²=1"], ["Focal relation", "c²=a²+b²"], ["Eccentricity", "e=c/a"], ["Horizontal hyperbola foci", "(±c,0)"], ["Vertical hyperbola foci", "(0,±c)"]],
    "For x²/9−y²/16=1, a=3, b=4 and c=5.",
    "A hyperbola uses subtraction between squared terms. Do not use the ellipse focal relation.",
    "For x²/9−y²/16=1, find c.",
    "Use c²=a²+b².",
    "5.",
    "c²=9+16=25, so c=5.",
    "The focal relation for a hyperbola is:",
    ["c²=a²−b²", "c²=a²+b²", "c=a−b", "c²=ab"], "c²=a²+b²",
    "The focal distance squared is the sum of a² and b²."
  ),

  // THREE-DIMENSIONAL GEOMETRY
  "Coordinates in Three Dimensions": makeLesson(
    "A point in three-dimensional space is represented using three coordinates: x, y and z.",
    [["Coordinates of a point", "P(x,y,z)"], ["XY plane", "z=0"], ["YZ plane", "x=0"], ["ZX plane", "y=0"], ["Origin", "(0,0,0)"]],
    "P(2,3,4) has x-coordinate 2, y-coordinate 3 and z-coordinate 4.",
    "Always write a three-dimensional point in the order (x,y,z).",
    "Which coordinate is zero for a point on the XY plane?",
    "The XY plane has no movement along the z-axis.",
    "The z-coordinate is zero.",
    "Every point on the XY plane has the form (x,y,0).",
    "A point on the YZ plane has which coordinate equal to zero?",
    ["x", "y", "z", "All three"], "x",
    "The YZ plane is defined by x=0."
  ),
  "Distance Between Two Points": makeLesson(
    "The distance formula calculates the straight-line distance between two points in three-dimensional space.",
    [["3D distance formula", "d=√[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²]"], ["Distance from origin", "d=√(x²+y²+z²)"], ["Distance in XY plane", "d=√[(x₂−x₁)²+(y₂−y₁)²]"]],
    "Distance from (1,2,3) to (4,6,3) is √(3²+4²+0²)=5.",
    "Subtract corresponding coordinates, square each difference, then add all three squares.",
    "Find the distance between (0,0,0) and (2,3,6).",
    "Use the distance from origin formula.",
    "7.",
    "d=√(2²+3²+6²)=√49=7.",
    "What is the distance from the origin to (1,2,2)?",
    ["3", "4", "5", "√5"], "3",
    "√(1²+2²+2²)=√9=3."
  ),

  // STATISTICS
  Range: makeLesson(
    "Range measures the spread of a dataset by calculating the difference between its highest and lowest values.",
    [["Range", "Range = Highest value − Lowest value"]],
    "For 2, 4, 6, 8, 10, range = 10−2 = 8.",
    "Range is the difference, not the ratio, between the highest and lowest values.",
    "Find the range of 5, 9, 12, 18.",
    "Subtract the smallest value from the largest.",
    "13.",
    "18−5=13.",
    "Find the range of 3, 7, 10, 15.",
    ["10", "12", "15", "18"], "12",
    "15−3=12."
  ),
  "Mean Deviation": makeLesson(
    "Mean deviation measures the average of the absolute deviations of observations from a central value such as the mean or median.",
    [["Mean deviation about mean", "MD = Σ|xᵢ−x̄|/n"], ["Mean deviation about median", "MD = Σ|xᵢ−M|/n"], ["For frequency data", "MD = Σfᵢ|xᵢ−A|/Σfᵢ"]],
    "For 2, 4, 6, the mean is 4. Mean deviation about the mean = (2+0+2)/3 = 4/3.",
    "Use absolute deviations. Do not allow negative deviations to cancel positive deviations.",
    "For data 2, 4, 6, find mean deviation about the mean.",
    "First calculate the mean, then absolute deviations.",
    "4/3.",
    "Mean=4. Absolute deviations are 2,0,2. Their average is 4/3.",
    "Mean deviation uses which type of deviations?",
    ["Squared deviations", "Absolute deviations", "Only negative deviations", "Only positive deviations"], "Absolute deviations",
    "Mean deviation is calculated using absolute differences from the chosen central value."
  ),
  Variance: makeLesson(
    "Variance measures how far the observations in a dataset are spread out from their mean.",
    [["Population variance", "σ² = Σ(xᵢ−μ)²/N"], ["Frequency data variance", "σ² = Σfᵢ(xᵢ−x̄)²/Σfᵢ"], ["Shortcut formula", "σ² = Σxᵢ²/N − μ²"]],
    "For 2, 4, 6, the mean is 4. Variance = [(2−4)²+(4−4)²+(6−4)²]/3 = 8/3.",
    "Square each deviation before adding. Variance is expressed in squared units.",
    "For 2, 4, 6, calculate the population variance.",
    "Find the mean and then the squared deviations.",
    "8/3.",
    "Mean=4. Squared deviations are 4,0,4. Their average is 8/3.",
    "Variance is calculated using:",
    ["Absolute deviations", "Squared deviations", "Only the range", "Only the median"], "Squared deviations",
    "Variance is the average of squared deviations from the mean."
  ),
  "Standard Deviation": makeLesson(
    "Standard deviation measures the typical spread of observations around their mean. It is the positive square root of variance.",
    [["Population standard deviation", "σ = √[Σ(xᵢ−μ)²/N]"], ["Standard deviation relation", "σ = √Variance"], ["Frequency data", "σ = √[Σfᵢ(xᵢ−x̄)²/Σfᵢ]"]],
    "If variance is 9, standard deviation = √9 = 3.",
    "Standard deviation is the square root of variance, not variance multiplied by 2.",
    "If the variance of a dataset is 25, find its standard deviation.",
    "Take the positive square root.",
    "5.",
    "Standard deviation = √25 = 5.",
    "If variance is 16, the standard deviation is:",
    ["2", "4", "8", "16"], "4",
    "√16=4."
  ),
};

// FORMULA X-RAY
function FormulaXRay({ lesson }) {
  return (
    <section style={styles.panel}>
      <h3>🔬 Formula X-Ray</h3>
      <p style={styles.muted}>
        Understand the important ideas and formulas in this topic.
      </p>

      {lesson.formulas.map(([name, formula], index) => (
        <div key={index} style={styles.formulaCard}>
          <strong>{name}</strong>
          <div style={styles.formula}>{formula}</div>
        </div>
      ))}

      <h4>Worked Example</h4>
      <p>{lesson.example}</p>

      <h4>Common Mistake to Avoid</h4>
      <p style={styles.warning}>{lesson.mistakes}</p>
    </section>
  );
}


// WHAT-IF EXPERIMENT
function WhatIfExperiment({ topic }) {
  const [firstTerm, setFirstTerm] = useState(2);
  const [difference, setDifference] = useState(3);
  const [termNumber, setTermNumber] = useState(5);

  if (topic !== "Arithmetic Progression") {
    return null;
  }

  const result = firstTerm + (termNumber - 1) * difference;

  return (
    <section style={styles.panel}>
      <h3>🧪 What-If Experiment</h3>
      <p style={styles.muted}>
        Change the values and see how the formula result changes instantly.
      </p>

      <div style={styles.formulaCard}>
        <strong>Arithmetic Progression</strong>
        <div style={styles.formula}>
          aₙ = a + (n − 1)d
        </div>
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>
          First term (a): <strong>{firstTerm}</strong>
        </label>
        <input
          type="range"
          min="1"
          max="20"
          value={firstTerm}
          onChange={(event) =>
            setFirstTerm(Number(event.target.value))
          }
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>
          Common difference (d): <strong>{difference}</strong>
        </label>
        <input
          type="range"
          min="1"
          max="10"
          value={difference}
          onChange={(event) =>
            setDifference(Number(event.target.value))
          }
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <label>
          Term number (n): <strong>{termNumber}</strong>
        </label>
        <input
          type="range"
          min="1"
          max="20"
          value={termNumber}
          onChange={(event) =>
            setTermNumber(Number(event.target.value))
          }
          style={{ width: "100%" }}
        />
      </div>

      <div style={styles.answerBox}>
        <strong>Live Result</strong>
        <h2>{result}</h2>
        <p>
          aₙ = {firstTerm} + ({termNumber} − 1) × {difference}
        </p>
        <p>
          aₙ = {firstTerm} + {(termNumber - 1) * difference}
        </p>
        <strong>
          The {termNumber}{termNumber === 1 ? "st" : termNumber === 2 ? "nd" : termNumber === 3 ? "rd" : "th"} term is {result}.
        </strong>
      </div>
    </section>
  );
}


// FORMULA DETECTIVE
function FormulaDetective({ lesson }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <section style={styles.panel}>
      <h3>🕵️ Formula Detective</h3>
      <p style={styles.muted}>
        Think through the problem before revealing the solution.
      </p>

      <div style={styles.problemBox}>
        <strong>Challenge</strong>
        <p>{lesson.detective.problem}</p>
      </div>

      <div style={styles.clueBox}>
        <strong>Clue</strong>
        <p>{lesson.detective.clue}</p>
      </div>

      <button
        style={styles.primaryButton}
        onClick={() => setShowAnswer(!showAnswer)}
      >
        {showAnswer ? "Hide Solution" : "Reveal Solution"}
      </button>

      {showAnswer && (
        <div style={styles.answerBox}>
          <strong>Answer: {lesson.detective.answer}</strong>
          <p>{lesson.detective.explanation}</p>
        </div>
      )}
    </section>
  );
}

// PRACTICE QUESTIONS
function PracticeQuestions({ lesson }) {
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const score = lesson.questions.filter(
    (question, index) => selected[index] === question.answer
  ).length;

  function resetQuiz() {
    setSelected({});
    setSubmitted(false);
  }

  return (
    <section style={styles.panel}>
      <h3>🧠 Practice Questions</h3>
      <p style={styles.muted}>
        Test your understanding of this topic.
      </p>

      {lesson.questions.map((question, index) => (
        <div key={index} style={styles.questionCard}>
          <strong>{index + 1}. {question.q}</strong>

          <div style={styles.options}>
            {question.options.map((option) => {
              const isSelected = selected[index] === option;
              const isCorrect = option === question.answer;

              let background = "#ffffff";
              let border = "1px solid #d1d5db";

              if (submitted && isCorrect) {
                background = "#dcfce7";
                border = "1px solid #16a34a";
              } else if (submitted && isSelected && !isCorrect) {
                background = "#fee2e2";
                border = "1px solid #dc2626";
              } else if (isSelected) {
                background = "#eff6ff";
                border = "1px solid #2563eb";
              }

              return (
                <button
                  key={option}
                  disabled={submitted}
                  onClick={() =>
                    setSelected((previous) => ({
                      ...previous,
                      [index]: option,
                    }))
                  }
                  style={{
                    ...styles.optionButton,
                    background,
                    border,
                  }}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div style={styles.explanation}>
              <strong>
                {selected[index] === question.answer
                  ? "Correct!"
                  : "Not quite. Correct answer: " + question.answer}
              </strong>
              <p>{question.why}</p>
            </div>
          )}
        </div>
      ))}

      {!submitted ? (
        <button
          style={{
            ...styles.primaryButton,
            opacity:
              Object.keys(selected).length !== lesson.questions.length
                ? 0.5
                : 1,
            cursor:
              Object.keys(selected).length !== lesson.questions.length
                ? "not-allowed"
                : "pointer",
          }}
          disabled={Object.keys(selected).length !== lesson.questions.length}
          onClick={() => setSubmitted(true)}
        >
          Submit Answers
        </button>
      ) : (
        <div>
          <h4>Your Score: {score}/{lesson.questions.length}</h4>
          <button style={styles.secondaryButton} onClick={resetQuiz}>
            Try Again
          </button>
        </div>
      )}
    </section>
  );
}

// TOPIC PAGE
function TopicLesson({ topic, onBack }) {
  const lesson = lessons[topic];

  if (!lesson) {
    return (
      <section style={styles.panel}>
        <button style={styles.backButton} onClick={onBack}>
          ← Back to Topics
        </button>
        <h2>{topic}</h2>
        <p>Learning content for this topic is being prepared.</p>
      </section>
    );
  }

  return (
    <div>
      <button style={styles.backButton} onClick={onBack}>
        ← Back to Topics
      </button>

      <div style={styles.lessonHeader}>
        <span style={styles.tag}>LEARNWISE FORMULA INTELLIGENCE</span>
        <h2>{topic}</h2>
        <p>{lesson.intro}</p>
      </div>

      <FormulaXRay lesson={lesson} />
      <FormulaDetective lesson={lesson} />
      <PracticeQuestions lesson={lesson} />
    </div>
  );
}

// MAIN FORMULA LIBRARY
export default function FormulaLibrary() {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [search, setSearch] = useState("");

  const categories = Array.isArray(mathCategories)
    ? mathCategories
    : [];

  const filteredCategories = categories
    .map((category) => ({
      ...category,
      chapters: (category.chapters || [])
        .map((chapter) => ({
          ...chapter,
          topics: (chapter.topics || []).filter((topic) =>
            topic.toLowerCase().includes(search.toLowerCase())
          ),
        }))
        .filter((chapter) => chapter.topics.length > 0),
    }))
    .filter((category) => category.chapters.length > 0);

  if (selectedTopic) {
    return (
      <div style={styles.container}>
        <TopicLesson
          topic={selectedTopic}
          onBack={() => setSelectedTopic(null)}
        />
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <span style={styles.tag}>LEARNWISE LEARNING LAB</span>
        <h2>Formula Intelligence Lab</h2>
        <p>
          Don't just memorise formulas. Understand when to use them,
          why they work and how to apply them.
        </p>
      </div>

      <div style={styles.searchArea}>
        <input
          type="text"
          placeholder="Search for a topic..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setSelectedChapter(null);
          }}
          style={styles.searchInput}
        />
      </div>

      {filteredCategories.length === 0 && (
        <p style={styles.muted}>No matching topics found.</p>
      )}

      {filteredCategories.map((category, categoryIndex) => (
        <div key={category.name || categoryIndex}>
          <h3 style={styles.categoryTitle}>{category.name}</h3>

          <div style={styles.chapterGrid}>
            {category.chapters.map((chapter, chapterIndex) => {
              const chapterKey = `${categoryIndex}-${chapterIndex}`;
              const isOpen = selectedChapter === chapterKey;

              return (
                <div key={chapterKey} style={styles.chapterCard}>
                  <button
                    style={styles.chapterButton}
                    onClick={() =>
                      setSelectedChapter(isOpen ? null : chapterKey)
                    }
                  >
                    <span>
                      <strong>{chapter.name}</strong>
                      <small style={styles.topicCount}>
                        {chapter.topics.length} topics
                      </small>
                    </span>
                    <span>{isOpen ? "−" : "+"}</span>
                  </button>

                  {isOpen && (
                    <div style={styles.topicList}>
                      {chapter.topics.map((topic) => (
                        <button
                          key={topic}
                          style={styles.topicButton}
                          onClick={() => setSelectedTopic(topic)}
                        >
                          <span>{topic}</span>
                          <span>→</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div style={styles.footerNote}>
        <strong>Learnwise learning approach</strong>
        <p>
          Understand the concept → Explore the formula → Solve a challenge
          → Test your knowledge.
        </p>
      </div>
    </div>
  );
}

// STYLES
const styles = {
  container: {
    width: "100%",
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "20px",
    boxSizing: "border-box",
    color: "var(--text-primary, #1f2937)",
  },
  hero: {
    padding: "28px",
    borderRadius: "18px",
    background: "var(--card-bg, #f1f5f9)",
    marginBottom: "24px",
  },
  tag: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "1px",
    color: "#2563eb",
    marginBottom: "10px",
  },
  searchArea: {
    marginBottom: "25px",
  },
  searchInput: {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "15px",
    boxSizing: "border-box",
    background: "var(--input-bg, #ffffff)",
    color: "var(--text-primary, #1f2937)",
  },
  categoryTitle: {
    marginTop: "28px",
    marginBottom: "14px",
  },
  chapterGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "14px",
  },
  chapterCard: {
    border: "1px solid var(--border-color, #e5e7eb)",
    borderRadius: "12px",
    overflow: "hidden",
    background: "var(--card-bg, #ffffff)",
  },
  chapterButton: {
    width: "100%",
    padding: "16px",
    border: "none",
    background: "transparent",
    color: "inherit",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "15px",
  },
  topicCount: {
    display: "block",
    marginTop: "5px",
    color: "#64748b",
    fontSize: "12px",
  },
  topicList: {
    borderTop: "1px solid var(--border-color, #e5e7eb)",
    padding: "8px",
  },
  topicButton: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "transparent",
    color: "inherit",
    textAlign: "left",
    cursor: "pointer",
    fontSize: "14px",
  },
  panel: {
    padding: "22px",
    marginTop: "20px",
    marginBottom: "20px",
    border: "1px solid var(--border-color, #e5e7eb)",
    borderRadius: "14px",
    background: "var(--card-bg, #ffffff)",
  },
  lessonHeader: {
    padding: "20px 0",
  },
  formulaCard: {
    padding: "14px",
    marginTop: "12px",
    borderRadius: "10px",
    background: "var(--formula-bg, #f1f5f9)",
  },
  formula: {
    marginTop: "8px",
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--text-primary, #1e293b)",
    overflowWrap: "anywhere",
  },
  muted: {
    color: "var(--text-secondary, #64748b)",
    fontSize: "14px",
  },
  warning: {
    padding: "12px",
    borderRadius: "8px",
    background: "#fff7ed",
    color: "#9a3412",
  },
  problemBox: {
    padding: "15px",
    borderRadius: "10px",
    background: "var(--formula-bg, #eff6ff)",
    marginBottom: "12px",
  },
  clueBox: {
    padding: "15px",
    borderRadius: "10px",
    background: "var(--formula-bg, #f8fafc)",
    marginBottom: "15px",
  },
  answerBox: {
    padding: "15px",
    borderRadius: "10px",
    background: "#dcfce7",
    color: "#166534",
    marginTop: "15px",
  },
  primaryButton: {
    padding: "11px 18px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "600",
    marginTop: "8px",
  },
  secondaryButton: {
    padding: "11px 18px",
    border: "1px solid #2563eb",
    borderRadius: "8px",
    background: "transparent",
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "600",
  },
  backButton: {
    padding: "10px 0",
    border: "none",
    background: "transparent",
    color: "#2563eb",
    cursor: "pointer",
    fontWeight: "600",
    marginBottom: "12px",
  },
  questionCard: {
    padding: "16px",
    border: "1px solid var(--border-color, #e5e7eb)",
    borderRadius: "10px",
    marginTop: "15px",
  },
  options: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "10px",
    marginTop: "14px",
  },
  optionButton: {
    padding: "12px",
    borderRadius: "8px",
    textAlign: "left",
    cursor: "pointer",
    color: "#1f2937",
  },
  explanation: {
    padding: "12px",
    marginTop: "12px",
    borderRadius: "8px",
    background: "var(--formula-bg, #f8fafc)",
  },
  footerNote: {
    marginTop: "30px",
    padding: "20px",
    borderRadius: "12px",
    background: "var(--card-bg, #f1f5f9)",
  },
};
