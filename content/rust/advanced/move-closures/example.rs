use std::thread;

fn main() {
    let names = vec![String::from("Ida"), String::from("Omar"), String::from("Kai"), String::from("Fredrik")];
    let first = names[..2].to_vec();
    let second = names[2..].to_vec();
    let a = thread::spawn(move || first.iter().map(|n| n.len()).sum::<usize>());
    let b = thread::spawn(move || second.iter().map(|n| n.len()).sum::<usize>());
    println!("Machine A: {}", a.join().unwrap());
    println!("Machine B: {}", b.join().unwrap());
    println!("Names in main: {}", names.len());
}
