use std::io;

fn main() {
    let train: Vec<u32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let test: Vec<u32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();

    let shared = test.iter().filter(|t| train.contains(t)).count();
    println!("{} of {} test tickets are not new", shared, test.len());
    if shared > 0 {
        println!("leak");
    } else {
        println!("clean");
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
