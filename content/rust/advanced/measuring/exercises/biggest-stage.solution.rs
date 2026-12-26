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
    let total: u32 = steps.iter().sum();
    let mut big = 0;
    for i in 1..steps.len() {
        if steps[i] > steps[big] {
            big = i;
        }
    }
    println!("slowest: {} {}%", names[big], steps[big] * 100 / total);
    println!("twice as fast saves: {}%", (steps[big] / 2) * 100 / total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
