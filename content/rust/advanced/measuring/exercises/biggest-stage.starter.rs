use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut names: Vec<String> = Vec::new();
    let mut steps: Vec<u32> = Vec::new();
    for _ in 0..n {
        let line = read_line();
        let parts: Vec<&str> = line.split(' ').collect();
        names.push(String::from(parts[0]));
        steps.push(parts[1].parse().unwrap());
    }
    // Find the total, and the stage with the most steps.
    println!("{} stages", names.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
