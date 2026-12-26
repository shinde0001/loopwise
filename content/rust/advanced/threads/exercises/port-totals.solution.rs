use std::io;
use std::thread;

fn main() {
    let ports: usize = read_line().parse().unwrap();
    let mut handles = Vec::new();
    for _ in 0..ports {
        let line = read_line();
        handles.push(thread::spawn(move || {
            line.split_whitespace().map(|word| word.parse::<u32>().unwrap()).sum::<u32>()
        }));
    }
    let mut total = 0;
    for (index, handle) in handles.into_iter().enumerate() {
        let sum = handle.join().unwrap();
        println!("Port {}: {}", index + 1, sum);
        total += sum;
    }
    println!("Total: {}", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
