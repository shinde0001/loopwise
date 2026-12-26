fn newest_fare(log: &Vec<u32>) -> Option<&u32> {
    if log.is_empty() {
        None
    } else {
        Some(&log[log.len() - 1])
    }
}

fn newest_port(log: &Vec<String>) -> Option<&String> {
    if log.is_empty() {
        None
    } else {
        Some(&log[log.len() - 1])
    }
}

fn main() {
    let fares = vec![450, 600, 700];
    let ports = vec![String::from("Ash Bay"), String::from("Old Mill")];
    println!("{:?}", newest_fare(&fares));
    println!("{:?}", newest_port(&ports));
}
