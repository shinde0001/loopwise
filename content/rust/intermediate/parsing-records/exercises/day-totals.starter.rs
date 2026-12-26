// file: main.rs
use std::fs;
use std::io;

fn main() {
    let name = read_line();
    let text = fs::read_to_string(&name).unwrap();
    for line in text.lines() {
        println!("{}", line);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
# file: thursday.txt
Swan,Old Mill,3
Heron,Old Mill,two
Wren,Ash Bay,4

Swan,Ash Bay
Heron, Reed Point ,2
Wren,Old Mill,5
# file: friday.txt
Swan,Ash Bay,2
Heron,Ash Bay,1
# file: broken.txt
Swan;Ash Bay;2
Heron,,1
