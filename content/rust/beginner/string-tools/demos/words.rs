fn main() {
    let line = "  2   1  ";
    let words: Vec<&str> = line.split_whitespace().collect();
    println!("{:?}", words);
    println!("{} words", words.len());
}
