fn main() {
    for typed in vec!["3", "three", "-2"] {
        match typed.parse::<u32>() {
            Ok(n) => println!("{}: a number, {}", typed, n),
            Err(_) => println!("{}: not a number", typed),
        }
    }
}
