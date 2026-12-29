const PICTURES: usize = 12;
const PARTS: usize = 3;

// The amount of ink of twelve scanned ticket digits, sorted by their digit.
const INK: [i32; PICTURES] = [12, 11, 13, 12, 5, 6, 6, 5, 9, 8, 9, 8];
const DIGIT: [u8; PICTURES] = [0, 0, 0, 0, 1, 1, 1, 1, 7, 7, 7, 7];

fn part_of(i: usize, blocks: bool) -> usize {
    if blocks {
        i / 4
    } else {
        i % PARTS
    }
}

fn count_right(blocks: bool) -> usize {
    let mut right = 0;
    for i in 0..PICTURES {
        let my_part = part_of(i, blocks);
        let mut best = PICTURES;
        for j in 0..PICTURES {
            if part_of(j, blocks) != my_part
                && (best == PICTURES || (INK[j] - INK[i]).abs() < (INK[best] - INK[i]).abs())
            {
                best = j;
            }
        }
        if DIGIT[best] == DIGIT[i] {
            right += 1;
        }
    }
    right
}

fn main() {
    println!("cut into blocks:  {} of {} right", count_right(true), PICTURES);
    println!("dealt like cards: {} of {} right", count_right(false), PICTURES);
}
