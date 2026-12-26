use std::collections::VecDeque;
use std::io;

fn main() {
    let count: u32 = read_line().parse().unwrap();
    let mut last: VecDeque<u32> = VecDeque::new();
    for _ in 0..count {
        let minutes: u32 = match read_line().parse() {
            Ok(n) => n,
            Err(_) => continue,
        };
        last.push_back(minutes);
        if last.len() > 5 {
            last.pop_front();
        }
        let mut sum = 0;
        for m in &last {
            sum += m;
        }
        println!("{} -> average of last {}: {}", minutes, last.len(), sum / last.len() as u32);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
