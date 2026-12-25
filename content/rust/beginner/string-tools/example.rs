fn main() {
    let line = "  old mill 2 1 ";
    let clean = line.trim().to_uppercase();
    println!("[{}]", clean);
    let words: Vec<&str> = clean.split_whitespace().collect();
    println!("{:?}", words);
    let adults: u32 = words[2].parse().unwrap();
    println!("Adults: {}", adults);
    println!("Starts with OLD: {}", clean.starts_with("OLD"));
}
