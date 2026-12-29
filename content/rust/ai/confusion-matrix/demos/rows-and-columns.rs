fn main() {
    let digits = [0, 1, 7];
    let matrix = [[3, 0, 1], [0, 3, 1], [0, 0, 4]];
    let mut right = 0;
    let mut all = 0;
    for k in 0..3 {
        let mut row = 0;
        let mut column = 0;
        for j in 0..3 {
            row += matrix[k][j];
            column += matrix[j][k];
        }
        println!("{}: found {} of {}, answer right {} of {}", digits[k], matrix[k][k], row, matrix[k][k], column);
        right += matrix[k][k];
        all += row;
    }
    println!("accuracy {} of {} = {:.2}", right, all, right as f64 / all as f64);
}
