use std::io;
use std::ops::Index;

struct FareTable {
    names: Vec<&'static str>,
    cents: Vec<u32>,
}

impl FareTable {
    fn has(&self, name: &str) -> bool {
        self.names.contains(&name)
    }
}

impl Index<&str> for FareTable {
    type Output = u32;

    fn index(&self, name: &str) -> &u32 {
        let position = self.names.iter().position(|n| *n == name).unwrap();
        &self.cents[position]
    }
}

fn main() {
    let table = FareTable { names: vec!["adult", "child", "bike"], cents: vec![450, 200, 150] };
    for name in read_lines() {
        if table.has(&name) {
            println!("{}: {}", name, table[name.as_str()]);
        } else {
            println!("unknown: {}", name);
        }
    }
}

fn read_lines() -> Vec<String> {
    let mut first = String::new();
    io::stdin().read_line(&mut first).unwrap();
    let n: usize = first.trim().parse().unwrap();
    let mut lines = Vec::new();
    for _ in 0..n {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        lines.push(String::from(line.trim()));
    }
    lines
}
