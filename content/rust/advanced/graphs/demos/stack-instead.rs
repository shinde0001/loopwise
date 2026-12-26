fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point", "Birch Cove", "Pike Landing", "Fern Quay"];
    let routes = [(0, 1), (0, 5), (1, 2), (1, 3), (5, 6), (2, 4), (3, 4), (6, 7), (4, 7)];
    let mut next_to: Vec<Vec<usize>> = vec![Vec::new(); ports.len()];
    for (a, b) in routes {
        next_to[a].push(b);
        next_to[b].push(a);
    }
    let mut legs: Vec<Option<usize>> = vec![None; ports.len()];
    let mut stack = vec![(0, 0)];
    while let Some((port, so_far)) = stack.pop() {
        if legs[port].is_some() {
            continue;
        }
        legs[port] = Some(so_far);
        for &other in next_to[port].iter().rev() {
            stack.push((other, so_far + 1));
        }
    }
    println!("Fern Quay with a queue: 3 legs");
    println!("Fern Quay with a stack: {} legs", legs[7].unwrap());
}
