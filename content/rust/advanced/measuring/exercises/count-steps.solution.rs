use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    let want: u32 = read_line().parse().unwrap();

    let mut steps = 0;
    let mut at: Option<usize> = None;
    for i in 0..list.len() {
        steps += 1;
        if list[i] == want {
            at = Some(i);
            break;
        }
    }
    match at {
        Some(i) => println!("found at {} after {} steps", i, steps),
        None => println!("missing after {} steps", steps),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
