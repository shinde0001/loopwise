fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];

    let mut total = 0;
    for p in ports {
        total += p.len() + 1;
    }

    let mut line = String::with_capacity(total);
    let room = line.capacity();
    for p in ports {
        line.push_str(p);
        line.push(';');
    }
    println!("{}", line);
    println!("the text did not grow the String: {}", line.capacity() == room);
}
