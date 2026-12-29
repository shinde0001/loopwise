use std::io::{self, Read};

fn place_of(digit: usize) -> usize {
    if digit == 7 {
        2
    } else {
        digit
    }
}

fn main() {
    let mut text = String::new();
    io::stdin().read_to_string(&mut text).unwrap();
    let mut numbers = text.split_whitespace().map(|t| t.parse::<usize>().unwrap());
    let n = numbers.next().unwrap();
    let mut matrix = [[0; 3]; 3];
    for _ in 0..n {
        let y = numbers.next().unwrap();
        let p = numbers.next().unwrap();
        matrix[place_of(y)][place_of(p)] += 1;
    }
    for row in matrix {
        println!("{} {} {}", row[0], row[1], row[2]);
    }
}
