fn main() {
    let totals = [40, 12, 55, 31, 55, 8, 47];
    let mut best: Vec<u32> = Vec::new();
    for t in totals {
        best.push(t);
        best.sort();
        best.reverse();
        best.truncate(3);
        println!("after {}: {:?}", t, best);
    }
}
