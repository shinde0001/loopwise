use std::io;

// The first line is a template such as capacity=80,home=Old Mill (both optional,
// defaults 100 and North Pier). Then a number, then that many names.
// One template makes many ferries: build takes &self, not self.
fn main() {
    let template = read_line();
    let count: usize = read_line().parse().unwrap();
    println!("Template: {}", template);
    for _ in 0..count {
        println!("Ferry: {}", read_line());
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
