use std::io;

fn seats_from(text: &str) -> u32 {
    text.parse().unwrap()
}

fn main() {
    loop {
        let text = read_line();
        if text == "end" {
            break;
        }
        println!("OK: {}", seats_from(&text));
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
