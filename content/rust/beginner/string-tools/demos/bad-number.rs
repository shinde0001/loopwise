fn main() {
    let line = "two 1";
    let words: Vec<&str> = line.split_whitespace().collect();
    let adults: u32 = words[0].parse().unwrap();
    println!("{}", adults);
}
