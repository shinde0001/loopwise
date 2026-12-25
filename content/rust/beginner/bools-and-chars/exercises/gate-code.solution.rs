fn main() {
    let first = 'c';
    let second = '4';
    let mut code = String::new();
    code.push(first.to_ascii_uppercase());
    code.push(second);
    println!("Code: {}", code);
    println!("First is a letter: {}", first.is_alphabetic());
    println!("Second is a digit: {}", second.is_ascii_digit());
}
