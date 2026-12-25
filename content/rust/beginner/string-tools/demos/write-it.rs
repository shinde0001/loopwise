fn main() {
    let line = "  Reed Point   3  ";
    let words: Vec<&str> = line.split_whitespace().collect();
    println!("{:?}", words);
}
