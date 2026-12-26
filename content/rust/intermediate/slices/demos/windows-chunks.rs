fn main() {
    let tickets = vec![12, 30, 25, 8, 40, 33, 5];
    let mut moves = Vec::new();
    for pair in tickets.windows(2) {
        if pair[1] > pair[0] {
            moves.push("up");
        } else {
            moves.push("down");
        }
    }
    println!("{:?}", moves);
    for page in tickets.chunks(3) {
        println!("{:?}", page);
    }
}
