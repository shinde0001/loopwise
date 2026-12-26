use std::io;

struct Gate {
    name: String,
}

impl Drop for Gate {
    fn drop(&mut self) {
        println!("{} closed", self.name);
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut gates: Vec<Gate> = Vec::new();
    for _ in 0..n {
        gates.push(Gate { name: read_line() });
    }
    println!("{} gates open", gates.len());
    if let Some(first) = gates.first() {
        println!("the first is {}", first.name);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
