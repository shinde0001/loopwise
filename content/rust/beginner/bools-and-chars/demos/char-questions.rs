fn main() {
    let a = 'b';
    let b = '7';
    println!("{} {}", a.is_alphabetic(), b.is_alphabetic());
    println!("{} {}", a.is_ascii_digit(), b.is_ascii_digit());
    println!("{} {}", a.is_uppercase(), a.to_ascii_uppercase());
}
