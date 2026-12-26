use std::fmt::Display;

fn describe<T, U>(first: T, second: U) -> String
where
    T: Display + Clone,
    U: Display,
{
    let copy = first.clone();
    format!("{} and {} and {}", first, second, copy)
}

fn main() {
    println!("{}", describe("Ash Bay", 450));
    println!("{}", describe(String::from("Heron"), 'x'));
}
