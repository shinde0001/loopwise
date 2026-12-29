fn main() {
    let digits = [0, 1, 7];
    let y = [0, 0, 0, 1, 1, 1, 2, 2, 2];
    let p = [0, 0, 0, 1, 2, 2, 2, 2, 1];
    let mut matrix = [[0; 3]; 3];
    for i in 0..y.len() {
        matrix[y[i]][p[i]] += 1;
    }
    for row in 0..3 {
        print!("true {}:", digits[row]);
        for column in 0..3 {
            print!(" {}", matrix[row][column]);
        }
        println!();
    }
}
