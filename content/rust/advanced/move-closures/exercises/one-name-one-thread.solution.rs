use std::io;
use std::thread;

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut handles = Vec::new();
    for _ in 0..count {
        let name = read_line();
        handles.push(thread::spawn(move || {
            let letters = name.len();
            (name, letters)
        }));
    }
    let mut total = 0;
    for handle in handles {
        let (name, letters) = handle.join().unwrap();
        println!("{}: {}", name, letters);
        total += letters;
    }
    println!("Letters: {}", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
