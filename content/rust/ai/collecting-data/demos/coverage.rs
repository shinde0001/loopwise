fn main() {
    let seen = [[4, 4, 4], [4, 4, 4], [4, 4, 4], [4, 4, 0], [4, 4, 0]];
    let mut with_data = 0;
    let mut cells = 0;
    for row in &seen {
        for &count in row {
            cells += 1;
            if count > 0 {
                with_data += 1;
            }
        }
    }
    println!("{} of {} groups have data", with_data, cells);
    println!("{} groups are empty", cells - with_data);
}
