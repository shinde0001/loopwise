use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    let want: u32 = read_line().parse().unwrap();

    let mut low = 0;
    let mut high = list.len();
    let mut steps = 0;
    let mut at: Option<usize> = None;
    while low < high {
        steps += 1;
        let mid = (low + high) / 2;
        if list[mid] == want {
            at = Some(mid);
            break;
        }
        if list[mid] < want {
            low = mid + 1;
        } else {
            high = mid;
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
