use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let words: Vec<&str> = line.split_whitespace().collect();
    let mut longest = "";
    for word in &words {
        if word.len() > longest.len() {
            longest = word;
        }
    }
    println!("Words: {}", words.len());
    println!("Longest: {}", longest);
}
