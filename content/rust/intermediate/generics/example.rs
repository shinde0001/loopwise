fn newest<T>(log: &Vec<T>) -> Option<&T> {
    if log.is_empty() {
        None
    } else {
        Some(&log[log.len() - 1])
    }
}

fn main() {
    let fares = vec![450, 600, 700];
    let ports = vec!["Ash Bay", "Old Mill"];
    let empty: Vec<u32> = Vec::new();
    println!("{:?}", newest(&fares));
    println!("{:?}", newest(&ports));
    println!("{:?}", newest(&empty));
}
