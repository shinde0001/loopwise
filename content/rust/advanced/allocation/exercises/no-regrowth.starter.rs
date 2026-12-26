use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut names: Vec<String> = Vec::new();
    for _ in 0..n {
        names.push(read_line());
    }

    // Every name is followed by a semicolon. Work out the length of the whole text first.
    let mut text = String::new();
    let room = text.capacity();
    for name in &names {
        text.push_str(name);
        text.push(';');
    }
    println!("{}", text);
    println!("grew: {}", text.capacity() != room);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
