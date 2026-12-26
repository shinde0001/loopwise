fn main() {
    let a = "42".parse::<u32>();
    let b = "42".parse::<f64>();
    let c = "-42".parse::<u32>();
    println!("{:?} {:?} {}", a, b, c.is_err());
    let mut names = Vec::<String>::new();
    names.push(String::from("Wren"));
    println!("{:?}", names);
}
