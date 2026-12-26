fn minutes_of(route: &[usize], legs: &[(usize, usize, u32)]) -> u32 {
    let mut total = 0;
    for pair in route.windows(2) {
        for &(a, b, minutes) in legs {
            if (a == pair[0] && b == pair[1]) || (a == pair[1] && b == pair[0]) {
                total += minutes;
            }
        }
    }
    total
}

fn main() {
    // 0 North Pier, 1 Birch Cove, 2 Pike Landing, 3 Fern Quay, 4 Ash Bay, 5 Old Mill, 6 Reed Point
    let legs = [(0, 1, 20), (1, 2, 95), (2, 3, 80), (0, 4, 40), (4, 5, 30), (5, 6, 45), (6, 3, 60)];
    let fewest = [0, 1, 2, 3];
    let other = [0, 4, 5, 6, 3];
    println!("fewest legs: {} legs, {} minutes", fewest.len() - 1, minutes_of(&fewest, &legs));
    println!("more legs: {} legs, {} minutes", other.len() - 1, minutes_of(&other, &legs));
}
