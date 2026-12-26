use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut all: Vec<u32> = Vec::new();
    for _ in 0..count {
        let minutes: u32 = match read_line().parse() {
            Ok(n) => n,
            Err(_) => continue,
        };
        all.push(minutes);
        let mut sum = 0;
        for m in &all {
            sum += m;
        }
        println!("{} -> average of all {}: {}", minutes, all.len(), sum / all.len() as u32);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
