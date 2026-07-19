import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class RapportsService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async produitsPlusVendus(dateDebut?: string, dateFin?: string) {
    let query = `
      SELECT lf.produit_id, lf.nom_produit,
             SUM(lf.quantite) AS quantite_vendue,
             SUM(lf.sous_total) AS chiffre_affaires
      FROM ligne_facture lf
      JOIN facture f ON f.id = lf.facture_id
    `;
    const params: any[] = [];

    if (dateDebut && dateFin) {
      query += ` WHERE f.date BETWEEN $1 AND $2`;
      params.push(dateDebut, dateFin);
    } else if (dateDebut) {
      query += ` WHERE f.date >= $1`;
      params.push(dateDebut);
    } else if (dateFin) {
      query += ` WHERE f.date <= $1`;
      params.push(dateFin);
    }

    query += `
      GROUP BY lf.produit_id, lf.nom_produit
      ORDER BY quantite_vendue DESC
    `;

    return this.dataSource.query(query, params);
  }

  async ventesParPeriode(granularite: string = 'jour') {
    const map: Record<string, string> = {
      jour: 'day',
      semaine: 'week',
      mois: 'month',
    };
    const trunc = map[granularite] ?? 'day';
    return this.dataSource.query(
      `SELECT date_trunc($1, date) AS periode, SUM(total) AS total_ventes
       FROM facture
       GROUP BY periode
       ORDER BY periode ASC`,
      [trunc],
    );
  }
}
