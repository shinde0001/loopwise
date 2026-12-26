fn main() {
    let mut seats = [10, 20, 30, 40];
    let (front, back) = seats.split_at_mut(2);
    front[0] += 1;
    back[0] += 1;
    println!("{:?}", seats);
}
