fn main() {
    let mut late: Vec<u32> = Vec::new();
    println!("empty:     len {}, room for {}", late.len(), late.capacity());

    late.push(15);
    println!("one item:  len {}, room for {}", late.len(), late.capacity());

    for minutes in [5, 40, 8, 22] {
        late.push(minutes);
    }
    println!("five items: len {}, room for {}", late.len(), late.capacity());

    let mut planned: Vec<u32> = Vec::with_capacity(5);
    for minutes in [15, 5, 40, 8, 22] {
        planned.push(minutes);
    }
    println!("planned:   len {}, room is enough: {}", planned.len(), planned.capacity() >= 5);

    planned.clear();
    println!("cleared:   len {}, room kept: {}", planned.len(), planned.capacity() >= 5);
}
