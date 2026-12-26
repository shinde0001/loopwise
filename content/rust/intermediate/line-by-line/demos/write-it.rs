use std::io;

fn main() {
    let mut longest = String::new();
    for line in io::stdin().lines() {
        let line = line.expect("the input should be text");
        if line.len() > longest.len() {
            longest = line;
        }
    }
    println!("Longest port name: {}", longest);
}
