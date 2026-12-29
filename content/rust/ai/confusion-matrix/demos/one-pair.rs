fn place_of(digit: u32) -> usize {
    match digit {
        0 => 0,
        1 => 1,
        7 => 2,
        _ => panic!("the reader knows only 0, 1 and 7"),
    }
}

fn main() {
    let mut matrix = [[0; 3]; 3];
    let y = [1, 1, 7, 0, 1];
    let p = [1, 7, 7, 0, 7];
    for i in 0..y.len() {
        matrix[place_of(y[i])][place_of(p[i])] += 1;
    }
    for row in matrix {
        println!("{} {} {}", row[0], row[1], row[2]);
    }
}
