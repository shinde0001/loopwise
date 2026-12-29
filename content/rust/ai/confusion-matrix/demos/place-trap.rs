fn main() {
    let y = [1, 7, 0];
    let mut matrix = [[0; 3]; 3];
    for digit in y {
        matrix[digit][digit] += 1;
    }
    println!("{:?}", matrix);
}
