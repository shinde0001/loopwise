fn main() {
    let mut size = 1_000_000;
    let mut halvings = 0;
    while size > 1 {
        size /= 2;
        halvings += 1;
    }
    println!("1000000 halved {} times to reach 1", halvings);
}
