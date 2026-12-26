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
        let line = read_line();
        let parts: Vec<&str> = line.split(',').collect();
        if parts[0] == "open" {
            gates.push(Gate { name: String::from(parts[1]) });
        }
    }
    println!("all closed");
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
