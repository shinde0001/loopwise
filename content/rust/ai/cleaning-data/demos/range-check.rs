fn main() {
    let capacity = 400;
    for n in [-30, 0, 120, 400, 401, 9000] {
        let ok = (0..=capacity).contains(&n);
        println!("{} -> {}", n, if ok { "possible" } else { "impossible" });
    }
}
