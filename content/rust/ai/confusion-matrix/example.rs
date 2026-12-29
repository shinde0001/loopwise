const MODELS: [[&str; 5]; 3] = [
    [".###.", "#...#", "#...#", "#...#", ".###."],
    ["..#..", ".##..", "..#..", "..#..", ".###."],
    ["#####", "....#", "...#.", "..#..", "..#.."],
];
const DIGITS: [u32; 3] = [0, 1, 7];

const PICTURES: [[&str; 5]; 12] = [
    [".###.", "#...#", "#...#", "#...#", "####."],
    [".##..", "#..#.", "#...#", "#...#", ".###."],
    ["..##.", ".#..#", "#...#", "#..#.", ".##.."],
    [".###.", "....#", "...#.", "...#.", ".##.."],
    ["..#..", "..#..", "..#..", "..#..", "..#.."],
    ["..#..", ".##..", "..#..", "..#..", "..#.."],
    [".###.", "...#.", "...#.", "..#..", "..#.."],
    ["...#.", "..##.", ".#.#.", "...#.", "...#."],
    ["#####", "....#", "....#", "...#.", "...#."],
    ["####.", "...#.", "..#..", "..#..", ".#..."],
    ["#####", "#...#", "...#.", "..#..", "..#.."],
    [".####", "....#", "...#.", ".###.", "..#.."],
];
const TRUE_PLACE: [usize; 12] = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2];

fn different_pixels(a: &[&str; 5], b: &[&str; 5]) -> usize {
    let mut count = 0;
    for (row_a, row_b) in a.iter().zip(b) {
        for (pixel_a, pixel_b) in row_a.chars().zip(row_b.chars()) {
            if pixel_a != pixel_b {
                count += 1;
            }
        }
    }
    count
}

fn main() {
    let mut matrix = [[0; 3]; 3];
    for (picture, &truth) in PICTURES.iter().zip(&TRUE_PLACE) {
        let mut answer = 0;
        for kind in 1..3 {
            if different_pixels(picture, &MODELS[kind]) < different_pixels(picture, &MODELS[answer]) {
                answer = kind;
            }
        }
        matrix[truth][answer] += 1;
    }
    println!("        0  1  7  (answer)");
    for kind in 0..3 {
        let row = matrix[kind];
        println!("true {} {:2} {:2} {:2}", DIGITS[kind], row[0], row[1], row[2]);
    }
}
