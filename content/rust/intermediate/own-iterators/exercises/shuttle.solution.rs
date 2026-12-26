use std::io;

struct Shuttle {
    ports: Vec<String>,
    at: usize,
    forward: bool,
}

impl Iterator for Shuttle {
    type Item = String;

    fn next(&mut self) -> Option<String> {
        let port = self.ports[self.at].clone();
        if self.ports.len() > 1 {
            if self.forward && self.at + 1 == self.ports.len() {
                self.forward = false;
            } else if !self.forward && self.at == 0 {
                self.forward = true;
            }
            if self.forward {
                self.at += 1;
            } else {
                self.at -= 1;
            }
        }
        Some(port)
    }
}

fn main() {
    let line = read_line();
    let stops: usize = read_line().parse().unwrap();
    let shuttle = Shuttle { ports: line.split(',').map(|p| p.to_string()).collect(), at: 0, forward: true };
    let route: Vec<String> = shuttle.take(stops).collect();
    println!("{}", route.join(" > "));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
