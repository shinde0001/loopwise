fn main() {
    let first = "1,Ash Bay,120";
    let second = " 1,ash bay,120 ";
    println!("same as typed: {}", first == second);
    let tidy = second.trim().to_lowercase();
    println!("same after trim and lower case: {}", first.to_lowercase() == tidy);
}
